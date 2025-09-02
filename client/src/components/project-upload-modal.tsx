import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { insertProjectSchema } from "@shared/schema";
import { z } from "zod";

const projectFormSchema = insertProjectSchema.extend({
  technologiesString: z.string().min(1, "Please enter at least one technology"),
  projectFiles: z.array(z.string()).optional(),
  deploymentUrl: z.string().optional(),
});

type ProjectFormData = z.infer<typeof projectFormSchema> & {
  technologiesString: string;
};

interface ProjectUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectUploadModal({ isOpen, onClose }: ProjectUploadModalProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [projectFiles, setProjectFiles] = useState<File[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      description: "",
      image: "",
      technologiesString: "",
      technologies: [],
      liveUrl: "",
      githubUrl: "",
      category: "",
      featured: false,
      projectFiles: [],
      deploymentUrl: "",
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: ProjectFormData) => {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("technologies", JSON.stringify(data.technologiesString.split(",").map(t => t.trim())));
      formData.append("liveUrl", data.liveUrl || "");
      formData.append("githubUrl", data.githubUrl || "");
      formData.append("category", data.category);
      formData.append("featured", (data.featured || false).toString());
      
      if (imageFile) {
        formData.append("image", imageFile);
      } else if (data.image) {
        formData.append("image", data.image);
      }
      
      // Handle project files
      projectFiles.forEach((file, index) => {
        formData.append(`projectFile_${index}`, file);
      });
      
      if (data.deploymentUrl) {
        formData.append("deploymentUrl", data.deploymentUrl);
      }

      const response = await fetch("/api/projects", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload project");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Project uploaded successfully!",
        description: "Your project has been added to the portfolio.",
      });
      form.reset();
      setImageFile(null);
      setProjectFiles([]);
      onClose();
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects/featured"] });
    },
    onError: (error) => {
      toast({
        title: "Failed to upload project",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ProjectFormData) => {
    uploadMutation.mutate(data);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleProjectFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setProjectFiles(files);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle data-testid="text-upload-modal-title">Upload New Project</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="My Awesome Project" 
                      {...field} 
                      data-testid="input-project-title"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your project..."
                      className="resize-none"
                      rows={3}
                      {...field}
                      data-testid="textarea-project-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <label className="block text-sm font-medium mb-2">Project Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-3 py-2 border border-border rounded-md"
                data-testid="input-project-image"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Or provide an image URL below
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Project Files (HTML, CSS, JS, etc.)</label>
              <input
                type="file"
                multiple
                accept=".html,.css,.js,.json,.md,.txt,.zip"
                onChange={handleProjectFilesChange}
                className="w-full px-3 py-2 border border-border rounded-md"
                data-testid="input-project-files"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Upload HTML files, CSS, JavaScript, or ZIP archive of your project
              </p>
              {projectFiles.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-medium">Selected files:</p>
                  <ul className="text-xs text-muted-foreground">
                    {projectFiles.map((file, index) => (
                      <li key={index}>• {file.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL (optional if file uploaded)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="https://example.com/image.jpg" 
                      {...field} 
                      data-testid="input-project-image-url"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="technologiesString"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Technologies (comma-separated)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="React, Node.js, MongoDB" 
                      {...field} 
                      data-testid="input-project-technologies"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-project-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Web Development">Web Development</SelectItem>
                      <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                      <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                      <SelectItem value="Graphic Design">Graphic Design</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid sm:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="liveUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Live URL (optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="https://myproject.com" 
                        {...field} 
                        value={field.value || ""}
                        data-testid="input-project-live-url"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="githubUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GitHub URL (optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="https://github.com/user/repo" 
                        {...field} 
                        value={field.value || ""}
                        data-testid="input-project-github-url"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <FormField
              control={form.control}
              name="deploymentUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deployment URL (for hosted projects)</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="https://myproject.netlify.app" 
                      {...field} 
                      value={field.value || ""}
                      data-testid="input-project-deployment-url"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            </div>

            <FormField
              control={form.control}
              name="featured"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Featured Project</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Display this project prominently on the homepage
                    </p>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value || false}
                      onCheckedChange={field.onChange}
                      data-testid="switch-project-featured"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-3 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                data-testid="button-cancel-upload"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={uploadMutation.isPending}
                data-testid="button-submit-upload"
              >
                {uploadMutation.isPending ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Uploading...
                  </>
                ) : (
                  "Upload Project"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
