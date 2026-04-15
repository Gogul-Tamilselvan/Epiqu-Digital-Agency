import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Plus, Edit, Trash2, Eye, EyeOff, LogOut, X, ImagePlus } from "lucide-react";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { useStories } from "@/hooks/useStories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import RichTextEditor from "@/components/RichTextEditor";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

interface StoryForm {
  title: string;
  excerpt: string;
  content: string;
  clientName: string;
  industry: string;
  coverImage: string;
  resultImages: string[];
  published: boolean;
}

const initialForm: StoryForm = {
  title: "",
  excerpt: "",
  content: "",
  clientName: "",
  industry: "",
  coverImage: "",
  resultImages: [],
  published: false,
};

const generateSlug = (text: string) => 
  text.toString().toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-');

const AdminStories = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const { stories, loading: storiesLoading } = useStories(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<StoryForm>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect if not logged in
  if (!authLoading && !user) {
    navigate("/admin");
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/admin");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingId) {
        // Update existing story
        await updateDoc(doc(db, "stories", editingId), {
          ...form,
          updatedAt: serverTimestamp(),
        });
        toast({ title: "Story updated successfully" });
      } else {
        // Create new story with slug as ID
        const slug = generateSlug(form.title || "story");
        const docRef = doc(db, "stories", slug);
        
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
           toast({ 
             title: "Slug already exists", 
             description: "This story title or slug is already taken.", 
             variant: "destructive" 
           });
           setIsSubmitting(false);
           return;
        }

        await setDoc(docRef, {
          ...form,
          slug,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        toast({ title: "Story created successfully" });
      }

      setForm(initialForm);
      setEditingId(null);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error saving story:", error);
      toast({
        title: "Error saving story",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (story: any) => {
    setForm({
      title: story.title,
      excerpt: story.excerpt,
      content: story.content,
      clientName: story.clientName,
      industry: story.industry,
      coverImage: story.coverImage,
      resultImages: story.resultImages || [],
      published: story.published,
    });
    setEditingId(story.id);
    setIsDialogOpen(true);
  };

  const addResultImage = () => {
    setForm({ ...form, resultImages: [...form.resultImages, ""] });
  };

  const updateResultImage = (index: number, value: string) => {
    const updated = [...form.resultImages];
    updated[index] = value;
    setForm({ ...form, resultImages: updated });
  };

  const removeResultImage = (index: number) => {
    setForm({ ...form, resultImages: form.resultImages.filter((_, i) => i !== index) });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "stories", id));
      toast({ title: "Story deleted successfully" });
    } catch (error) {
      console.error("Error deleting story:", error);
      toast({
        title: "Error deleting story",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const togglePublished = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "stories", id), {
        published: !currentStatus,
        updatedAt: serverTimestamp(),
      });
      toast({
        title: currentStatus ? "Story unpublished" : "Story published",
      });
    } catch (error) {
      console.error("Error toggling publish status:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Manage Stories | EpiqU Admin</title>
      </Helmet>

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-40 pb-16">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-display font-medium text-foreground">
                  Manage Stories
                </h1>
                <p className="text-muted-foreground">
                  Create and manage client success stories
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Dialog open={isDialogOpen} onOpenChange={(open) => {
                  setIsDialogOpen(open);
                  if (!open) {
                    setForm(initialForm);
                    setEditingId(null);
                  }
                }}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" /> New Story
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>
                        {editingId ? "Edit Story" : "Create New Story"}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={form.title}
                          onChange={(e) => setForm({ ...form, title: e.target.value })}
                          placeholder="E.g., How We Grew Fashion Brand's Revenue by 300%"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="clientName">Client Name</Label>
                          <Input
                            id="clientName"
                            value={form.clientName}
                            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                            placeholder="E.g., Fashion Co."
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="industry">Industry</Label>
                          <Input
                            id="industry"
                            value={form.industry}
                            onChange={(e) => setForm({ ...form, industry: e.target.value })}
                            placeholder="E.g., Fashion & Retail"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="coverImage">Cover Image Link (URL)</Label>
                        <Input
                          id="coverImage"
                          value={form.coverImage}
                          onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                          placeholder="https://example.com/image.jpg"
                          required
                        />
                      </div>

                      {/* Result Images */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label>Result Links (Gallery URLs)</Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addResultImage}
                            className="gap-1"
                          >
                            <ImagePlus className="w-4 h-4" /> Add Link
                          </Button>
                        </div>
                        {form.resultImages.length === 0 ? (
                          <p className="text-sm text-muted-foreground py-4 text-center border border-dashed border-border rounded-lg">
                            No result image links added yet. Click "Add Link" to showcase client results.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {form.resultImages.map((url, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <Input
                                  value={url}
                                  onChange={(e) => updateResultImage(index, e.target.value)}
                                  placeholder={`Result image ${index + 1} URL`}
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeResultImage(index)}
                                  className="shrink-0"
                                >
                                  <X className="w-4 h-4 text-destructive" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="excerpt">Excerpt</Label>
                        <Textarea
                          id="excerpt"
                          value={form.excerpt}
                          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                          placeholder="A brief summary of the story (1-2 sentences)"
                          rows={2}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="content">Content</Label>
                        <RichTextEditor
                          id="content"
                          value={form.content}
                          onChange={(content) => setForm({ ...form, content })}
                          placeholder="<p>Write your story content here...</p>"
                          rows={12}
                          required
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <Switch
                          id="published"
                          checked={form.published}
                          onCheckedChange={(checked) => setForm({ ...form, published: checked })}
                        />
                        <Label htmlFor="published">Publish immediately</Label>
                      </div>

                      <div className="flex justify-end gap-3 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                          {isSubmitting ? "Saving..." : editingId ? "Update Story" : "Create Story"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </Button>
              </div>
            </div>

            {/* Stories List */}
            {storiesLoading ? (
              <p className="text-muted-foreground">Loading stories...</p>
            ) : stories.length === 0 ? (
              <div className="text-center py-16 bg-card rounded-2xl border border-border/50">
                <p className="text-muted-foreground mb-4">No stories yet</p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Create your first story
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {stories.map((story) => (
                  <div
                    key={story.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-card rounded-xl border border-border/50"
                  >
                    <img
                      src={story.coverImage || "/placeholder.svg"}
                      alt={story.title}
                      className="w-24 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">
                        {story.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {story.clientName} • {story.industry}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => togglePublished(story.id, story.published)}
                        title={story.published ? "Unpublish" : "Publish"}
                      >
                        {story.published ? (
                          <Eye className="w-4 h-4 text-green-500" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(story)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Story?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the story.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(story.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminStories;
