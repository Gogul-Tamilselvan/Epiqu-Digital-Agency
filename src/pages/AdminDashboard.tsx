import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Plus, Edit, Trash2, Eye, EyeOff, LogOut, Package, BookOpen, Users, ImagePlus, X, Download, BarChart2 } from "lucide-react";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { useStories } from "@/hooks/useStories";
import { useProducts, Product } from "@/hooks/useProducts";
import { useBlogs, Blog } from "@/hooks/useBlogs";
import { useOrders, Order } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";
import { ShoppingBag, CheckCircle, MailOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { AdminAnalytics } from "@/components/AdminAnalytics";

// defaulting back to Textarea for simple rapid deployment, or assuming basic HTML input.

const generateSlug = (text: string) => text.toString().toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-');

const AdminDashboard = () => {
  const { user, loading: authLoading, logout } = useAuth();
  
  // Entity Hooks
  const { stories, loading: storiesLoading } = useStories(false);
  const { products, loading: productsLoading } = useProducts(false);
  const { blogs, loading: blogsLoading } = useBlogs(false);
  const { orders, loading: ordersLoading } = useOrders();

  const navigate = useNavigate();
  const { toast } = useToast();

  // Initial forms constants to prevent Firebase 'undefined' field errors
  const initialProductForm: Partial<Product> = { title: "", subtitle: "", price: "", reviews: "0 Reviews", color: "from-zinc-800 to-black", accent: "text-white", iconName: "Box", imageLink: "", demoUrl: "", description: "", published: false, slug: "", metaTitle: "", metaDescription: "" };
  const initialBlogForm: Partial<Blog> = { title: "", excerpt: "", content: "", coverImage: "", author: "EpiqU Editorial", published: false, slug: "", metaTitle: "", metaDescription: "" };
  const initialStoryForm = { title: "", excerpt: "", content: "", clientName: "", industry: "", coverImage: "", resultImages: [] as string[], published: false, slug: "", metaTitle: "", metaDescription: "" };

  // Forms state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [productForm, setProductForm] = useState<Partial<Product>>(initialProductForm);
  const [blogForm, setBlogForm] = useState<Partial<Blog>>(initialBlogForm);
  const [storyForm, setStoryForm] = useState(initialStoryForm);

  const [productDialog, setProductDialog] = useState(false);
  const [blogDialog, setBlogDialog] = useState(false);
  const [storyDialog, setStoryDialog] = useState(false);

  if (!authLoading && !user) {
    navigate("/admin");
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/admin");
  };

  // ---- PRODUCT HANDLERS ----
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, "products", editingId), { ...productForm, updatedAt: serverTimestamp() });
        toast({ title: "Product updated" });
      } else {
        const slug = productForm.slug || generateSlug(productForm.title || "product");
        const docRef = doc(db, "products", slug);
        
        // Prevent overwriting if slug already exists
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
           toast({ title: "Slug already exists", description: "This product title or slug is already taken.", variant: "destructive" });
           setIsSubmitting(false);
           return;
        }

        await setDoc(docRef, { 
          ...productForm, 
          slug,
          createdAt: serverTimestamp(), 
          updatedAt: serverTimestamp() 
        });
        toast({ title: "Product created" });
      }
      setProductDialog(false);
    } catch(err: any) {
      console.error(err);
      toast({ title: "Error Saving Product", description: err.message || "Unknown error", variant: "destructive" });
    } finally { setIsSubmitting(false); }
  };

  const handleProductDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "products", id));
      toast({ title: "Product deleted" });
    } catch(err) { toast({ title: "Error deleting", variant: "destructive" }); }
  };

  const toggleProductPublish = async (id: string, published: boolean) => {
    await updateDoc(doc(db, "products", id), { published: !published, updatedAt: serverTimestamp() });
  };

  // ---- BLOG HANDLERS ----
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, "blogs", editingId), { ...blogForm, updatedAt: serverTimestamp() });
        toast({ title: "Blog updated" });
      } else {
        const slug = blogForm.slug || generateSlug(blogForm.title || "blog");
        const docRef = doc(db, "blogs", slug);

        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
           toast({ title: "Slug already exists", description: "This blog title or slug is already taken.", variant: "destructive" });
           setIsSubmitting(false);
           return;
        }

        await setDoc(docRef, { 
          ...blogForm, 
          slug,
          createdAt: serverTimestamp(), 
          updatedAt: serverTimestamp() 
        });
        toast({ title: "Blog created" });
      }
      setBlogDialog(false);
    } catch(err: any) {
      console.error(err);
      toast({ title: "Error Saving Blog", description: err.message || "Unknown error", variant: "destructive" });
    } finally { setIsSubmitting(false); }
  };

  const handleBlogDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "blogs", id));
      toast({ title: "Blog deleted" });
    } catch(err) { toast({ title: "Error deleting", variant: "destructive" }); }
  };

  const toggleBlogPublish = async (id: string, published: boolean) => {
    await updateDoc(doc(db, "blogs", id), { published: !published, updatedAt: serverTimestamp() });
  };

  // ---- STORY HANDLERS ----
  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, "stories", editingId), { ...storyForm, updatedAt: serverTimestamp() });
        toast({ title: "Story updated" });
      } else {
        const slug = storyForm.slug || generateSlug(storyForm.title || "story");
        const docRef = doc(db, "stories", slug);

        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
           toast({ title: "Slug already exists", description: "This story title or slug is already taken.", variant: "destructive" });
           setIsSubmitting(false);
           return;
        }

        await setDoc(docRef, { 
          ...storyForm, 
          slug,
          createdAt: serverTimestamp(), 
          updatedAt: serverTimestamp() 
        });
        toast({ title: "Story created" });
      }
      setStoryDialog(false);
    } catch(err: any) {
      console.error(err);
      toast({ title: "Error Saving Story", description: err.message || "Unknown error", variant: "destructive" });
    } finally { setIsSubmitting(false); }
  };

  const handleStoryDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "stories", id));
      toast({ title: "Story deleted" });
    } catch(err) { toast({ title: "Error deleting", variant: "destructive" }); }
  };

  const toggleStoryPublish = async (id: string, published: boolean) => {
    await updateDoc(doc(db, "stories", id), { published: !published, updatedAt: serverTimestamp() });
  };

  const markOrderFulfilled = async (id: string) => {
    await updateDoc(doc(db, "orders", id), { status: "fulfilled", updatedAt: serverTimestamp() });
    toast({ title: "Order marked as fulfilled" });
  };

  const generateSitemap = () => {
    // Automatically capture the production domain directly from the live browser!
    const origin = window.location.origin;
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    const addUrl = (path: string, priority: string) => {
      xml += `\n  <url>\n    <loc>${origin}${path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    };

    // Static Core Directories
    addUrl("", "1.0");
    addUrl("/store", "0.9");
    addUrl("/blog", "0.9");
    addUrl("/our-clients", "0.8");

    // Generated Editorial Articles Routes
    blogs.filter(b => b.published).forEach(b => {
      addUrl(`/blog/${b.id}`, "0.7");
    });

    // Generated Client Story Routes
    stories.filter(s => s.published).forEach(s => {
      addUrl(`/our-clients/${s.id}`, "0.7");
    });

    xml += `\n</urlset>`;

    // Browser Blob Extraction
    const blob = new Blob([xml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({ title: "Sitemap Compiled", description: "Successfully downloaded sitemap.xml for Google Search Console." });
  };

  if (authLoading) return <div className="min-h-screen bg-[#0A0E0B] flex items-center justify-center"><p className="text-zinc-500">Loading...</p></div>;

  return (
    <>
      <Helmet><title>Master Dashboard | EpiqU Admin</title></Helmet>
      
      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden">
        {/* Glow ambients */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <Navbar />

        <main className="pt-40 pb-24 relative z-10">
          <div className="container mx-auto px-6 max-w-6xl">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
               <div>
                  <h1 className="text-3xl font-display font-medium text-white mb-2 flex items-center gap-3">
                    <span className="bg-[#9CF08B] text-black w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xl">E</span>
                    Master Dashboard
                  </h1>
                  <p className="text-zinc-400">Manage digital scope, publications, and SEO architecture.</p>
               </div>
               <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 bg-black/40 border border-white/5 p-1.5 rounded-xl mt-4 md:mt-0 w-full md:w-auto">
                 <Button onClick={generateSitemap} className="bg-[#9CF08B]/10 text-[#9CF08B] hover:bg-[#9CF08B] hover:text-black transition-colors border border-[#9CF08B]/20 whitespace-nowrap">
                    <Download className="w-4 h-4 mr-2" /> Download Sitemap.xml
                 </Button>
                 <Button variant="ghost" onClick={handleLogout} className="text-zinc-500 hover:text-red-400 hover:bg-red-400/10 whitespace-nowrap">
                    <LogOut className="w-4 h-4 mr-2" /> End Session
                 </Button>
               </div>
            </div>

            <Tabs defaultValue="analytics" className="w-full">
               <TabsList className="bg-[#111] border border-white/5 mb-8 justify-start w-full overflow-x-auto hide-scrollbar h-auto gap-1 p-2">
                  <TabsTrigger value="analytics" className="data-[state=active]:bg-[#9CF08B] data-[state=active]:text-black transition-colors"><BarChart2 className="w-4 h-4 mr-2" /> Analytics</TabsTrigger>
                  <TabsTrigger value="products" className="data-[state=active]:bg-[#9CF08B] data-[state=active]:text-black transition-colors"><Package className="w-4 h-4 mr-2" /> Store Products</TabsTrigger>
                  <TabsTrigger value="orders" className="data-[state=active]:bg-[#9CF08B] data-[state=active]:text-black transition-colors"><ShoppingBag className="w-4 h-4 mr-2" /> Sales & Orders</TabsTrigger>
                  <TabsTrigger value="blogs" className="data-[state=active]:bg-[#9CF08B] data-[state=active]:text-black transition-colors"><BookOpen className="w-4 h-4 mr-2" /> Blog Posts</TabsTrigger>
                  <TabsTrigger value="clients" className="data-[state=active]:bg-[#9CF08B] data-[state=active]:text-black transition-colors"><Users className="w-4 h-4 mr-2" /> Client Stories</TabsTrigger>
               </TabsList>

               {/* ANALYTICS TAB */}
               <TabsContent value="analytics" className="animate-fade-in">
                  <AdminAnalytics blogs={blogs} stories={stories} products={products} />
               </TabsContent>

               {/* PRODUCTS TAB */}
               <TabsContent value="products" className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl font-medium text-white">Digital Store Catalog</h2>
                     <Button className="bg-[#9CF08B] text-black hover:bg-white transition-colors" onClick={() => { setEditingId(null); setProductForm(initialProductForm); setProductDialog(true); }}><Plus className="w-4 h-4 mr-2" /> New Product</Button>
                  </div>

                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden p-6 shadow-xl">
                     {productsLoading ? <p className="text-zinc-400">Loading DB...</p> : products.length === 0 ? <p className="text-zinc-500">No products configured.</p> : (
                        <div className="space-y-4">
                           {products.map(p => (
                              <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/5 bg-black/40 rounded-xl hover:border-white/20 transition-all">
                                 <div>
                                    <h3 className="font-medium text-white">{p.title}</h3>
                                    <p className="text-xs text-zinc-400">{p.price} • {p.subtitle}</p>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" onClick={() => toggleProductPublish(p.id, p.published)} className={p.published ? "text-[#9CF08B]" : "text-zinc-600"}>{p.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}</Button>
                                    <Button variant="ghost" size="icon" onClick={() => { setEditingId(p.id); setProductForm(p); setProductDialog(true); }} className="text-zinc-300"><Edit className="w-4 h-4" /></Button>
                                    <AlertDialog>
                                       <AlertDialogTrigger asChild><Button variant="ghost" size="icon" className="text-red-400"><Trash2 className="w-4 h-4" /></Button></AlertDialogTrigger>
                                       <AlertDialogContent className="bg-[#111] border border-white/10 text-white">
                                          <AlertDialogHeader><AlertDialogTitle>Delete {p.title}?</AlertDialogTitle><AlertDialogDescription>This removes the product permanently.</AlertDialogDescription></AlertDialogHeader>
                                          <AlertDialogFooter><AlertDialogCancel className="bg-black/40 border-white/10 text-white hover:bg-white/10">Abort</AlertDialogCancel><AlertDialogAction className="bg-red-500 text-white hover:bg-red-600" onClick={() => handleProductDelete(p.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                                       </AlertDialogContent>
                                    </AlertDialog>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </TabsContent>

               {/* ORDERS TAB */}
               <TabsContent value="orders" className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl font-medium text-white">Customer Orders (Manual Fulfillment)</h2>
                  </div>

                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden p-6 shadow-xl space-y-4">
                     {ordersLoading ? <p className="text-zinc-400">Loading Orders...</p> : (orders && orders.length === 0) ? <p className="text-zinc-500">No sales logged yet.</p> : (
                        <div className="space-y-6">
                           {orders.map(order => (
                              <div key={order.id} className={`p-6 border rounded-2xl transition-all ${order.status === 'fulfilled' ? 'border-zinc-800 bg-black/20 opacity-60' : 'border-[#9CF08B]/20 bg-[#9CF08B]/5'}`}>
                                 <div className="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center mb-4">
                                    <div className="flex items-center gap-3">
                                       <div className={`p-2 rounded-lg ${order.status === 'fulfilled' ? 'bg-zinc-800 text-zinc-500' : 'bg-[#9CF08B] text-black shadow-[0_0_10px_rgba(156,240,139,0.5)]'}`}>
                                          <MailOpen className="w-5 h-5" />
                                       </div>
                                       <div>
                                          <h3 className="font-semibold text-white text-lg">{order.customerEmail}</h3>
                                          <p className="text-xs text-zinc-500 font-mono">ID: {order.razorpayPaymentId} • {new Date(order.createdAt?.toMillis ? order.createdAt.toMillis() : 0).toLocaleString()}</p>
                                       </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       {order.status !== 'fulfilled' ? (
                                          <Button onClick={() => markOrderFulfilled(order.id)} className="bg-[#9CF08B] text-black hover:bg-white text-xs h-8 px-4 font-bold rounded-lg shadow-lg">
                                             <CheckCircle className="w-3 h-3 mr-1.5" /> Mark as Sent
                                          </Button>
                                       ) : (
                                          <span className="text-[#9CF08B] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 px-3 py-1 bg-[#9CF08B]/10 rounded-full border border-[#9CF08B]/20">
                                             <CheckCircle className="w-3 h-3" /> Link Fulfilled
                                          </span>
                                       )}
                                    </div>
                                 </div>
                                 
                                 <div className="pl-11 space-y-2 border-l border-white/5 ml-5">
                                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-tighter">Purchased Items:</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                       {order.items.map((item, idx) => (
                                          <div key={idx} className="bg-black/40 border border-white/5 p-3 rounded-xl flex justify-between items-center">
                                             <span className="text-sm font-medium text-white">{item.productTitle}</span>
                                             <span className="text-xs font-mono text-zinc-500">{item.price}</span>
                                          </div>
                                       ))}
                                    </div>
                                    <p className="text-sm font-bold text-[#9CF08B] pt-2">Total Paid: ${order.totalAmount.toFixed(2)}</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </TabsContent>

               {/* BLOGS TAB */}
               <TabsContent value="blogs" className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl font-medium text-white">Editorial Articles</h2>
                     <Button className="bg-[#9CF08B] text-black hover:bg-white transition-colors" onClick={() => { setEditingId(null); setBlogForm(initialBlogForm); setBlogDialog(true); }}><Plus className="w-4 h-4 mr-2" /> New Post</Button>
                  </div>

                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden p-6 shadow-xl">
                     {blogsLoading ? <p className="text-zinc-400">Loading DB...</p> : blogs.length === 0 ? <p className="text-zinc-500">No blog posts configured.</p> : (
                        <div className="space-y-4">
                           {blogs.map(b => (
                              <div key={b.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/5 bg-black/40 rounded-xl hover:border-white/20 transition-all">
                                 <div>
                                    <h3 className="font-medium text-white">{b.title}</h3>
                                    <p className="text-xs text-zinc-400">{b.author}</p>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" onClick={() => toggleBlogPublish(b.id, b.published)} className={b.published ? "text-[#9CF08B]" : "text-zinc-600"}>{b.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}</Button>
                                    <Button variant="ghost" size="icon" onClick={() => { setEditingId(b.id); setBlogForm(b); setBlogDialog(true); }} className="text-zinc-300"><Edit className="w-4 h-4" /></Button>
                                    <AlertDialog>
                                       <AlertDialogTrigger asChild><Button variant="ghost" size="icon" className="text-red-400"><Trash2 className="w-4 h-4" /></Button></AlertDialogTrigger>
                                       <AlertDialogContent className="bg-[#111] border border-white/10 text-white">
                                          <AlertDialogHeader><AlertDialogTitle>Delete {b.title}?</AlertDialogTitle><AlertDialogDescription>This removes the blog permanently.</AlertDialogDescription></AlertDialogHeader>
                                          <AlertDialogFooter><AlertDialogCancel className="bg-black/40 border-white/10 text-white hover:bg-white/10">Abort</AlertDialogCancel><AlertDialogAction className="bg-red-500 text-white hover:bg-red-600" onClick={() => handleBlogDelete(b.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                                       </AlertDialogContent>
                                    </AlertDialog>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </TabsContent>

               {/* CLIENT STORIES TAB */}
               <TabsContent value="clients" className="animate-fade-in">
                  <div className="flex justify-between items-center mb-6">
                     <h2 className="text-xl font-medium text-white">Client Success Stories</h2>
                     <Button className="bg-[#9CF08B] text-black hover:bg-white transition-colors" onClick={() => { setEditingId(null); setStoryForm(initialStoryForm); setStoryDialog(true); }}><Plus className="w-4 h-4 mr-2" /> New Story</Button>
                  </div>

                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden p-6 shadow-xl">
                     {storiesLoading ? <p className="text-zinc-400">Loading DB...</p> : stories.length === 0 ? <p className="text-zinc-500">No stories configured.</p> : (
                        <div className="space-y-4">
                           {stories.map(s => (
                              <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/5 bg-black/40 rounded-xl hover:border-white/20 transition-all">
                                 <div>
                                    <h3 className="font-medium text-white">{s.title}</h3>
                                    <p className="text-xs text-zinc-400">{s.clientName} • {s.industry}</p>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" onClick={() => toggleStoryPublish(s.id, s.published)} className={s.published ? "text-[#9CF08B]" : "text-zinc-600"}>{s.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}</Button>
                                    <Button variant="ghost" size="icon" onClick={() => { setEditingId(s.id); setStoryForm({ ...initialStoryForm, ...s, resultImages: s.resultImages || [] }); setStoryDialog(true); }} className="text-zinc-300"><Edit className="w-4 h-4" /></Button>
                                    <AlertDialog>
                                       <AlertDialogTrigger asChild><Button variant="ghost" size="icon" className="text-red-400"><Trash2 className="w-4 h-4" /></Button></AlertDialogTrigger>
                                       <AlertDialogContent className="bg-[#111] border border-white/10 text-white">
                                          <AlertDialogHeader><AlertDialogTitle>Delete {s.title}?</AlertDialogTitle><AlertDialogDescription>This removes the story permanently.</AlertDialogDescription></AlertDialogHeader>
                                          <AlertDialogFooter><AlertDialogCancel className="bg-black/40 border-white/10 text-white hover:bg-white/10">Abort</AlertDialogCancel><AlertDialogAction className="bg-red-500 text-white hover:bg-red-600" onClick={() => handleStoryDelete(s.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                                       </AlertDialogContent>
                                    </AlertDialog>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </TabsContent>
            </Tabs>

            {/* PRODUCT MODAL */}
            <Dialog open={productDialog} onOpenChange={setProductDialog}>
               <DialogContent className="max-w-xl bg-[#111] border-white/10 text-white max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle className="text-2xl font-display">{editingId ? "Edit Product" : "New Product"}</DialogTitle></DialogHeader>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                     <div className="space-y-1"><Label>Product Title</Label><Input value={productForm.title || ""} onChange={e=>{
                        const val = e.target.value;
                        setProductForm({...productForm, title: val, slug: !productForm.slug || productForm.slug === generateSlug(productForm.title||'') ? generateSlug(val) : productForm.slug, metaTitle: !productForm.metaTitle || productForm.metaTitle === productForm.title ? val : productForm.metaTitle});
                     }} required className="bg-black/40 border-white/10 text-white font-medium" /></div>
                     
                     <div className="space-y-1"><Label>Subtitle (Value Prop)</Label><Input value={productForm.subtitle || ""} onChange={e=>{
                        const val = e.target.value;
                        setProductForm({...productForm, subtitle: val, metaDescription: !productForm.metaDescription || productForm.metaDescription === productForm.subtitle ? val : productForm.metaDescription});
                     }} required className="bg-black/40 border-white/10 text-white" /></div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1"><Label>Price</Label><Input value={productForm.price || ""} onChange={e=>setProductForm({...productForm, price: e.target.value})} placeholder="$199.00" required className="bg-black/40 border-white/10 text-white" /></div>
                        <div className="space-y-1"><Label>Reviews Tally</Label><Input value={productForm.reviews || ""} onChange={e=>setProductForm({...productForm, reviews: e.target.value})} placeholder="42 Reviews" className="bg-black/40 border-white/10 text-white" /></div>
                     </div>
                     <div className="space-y-1"><Label>Full Description</Label><Textarea value={productForm.description || ""} onChange={e=>setProductForm({...productForm, description: e.target.value})} placeholder="Comprehensive product description..." className="bg-black/40 border-white/10 text-white" rows={4} /></div>
                     <div className="space-y-1"><Label>Demo Embed Link (URL)</Label><Input value={productForm.demoUrl || ""} onChange={e=>setProductForm({...productForm, demoUrl: e.target.value})} placeholder="https://demo.example.com" className="bg-black/40 border-white/10 text-white font-mono text-sm" /></div>
                     <div className="space-y-1"><Label>CSS Gradient Color</Label><Input value={productForm.color || ""} onChange={e=>setProductForm({...productForm, color: e.target.value})} placeholder="from-green-500 to-black" className="bg-black/40 border-white/10 text-white" /></div>
                     <div className="space-y-1"><Label>Lucide Icon Name</Label><Input value={productForm.iconName || ""} onChange={e=>setProductForm({...productForm, iconName: e.target.value})} placeholder="Box, Laptop, Activity..." className="bg-black/40 border-white/10 text-white" /></div>
                     <div className="space-y-1"><Label>Custom Image Link (URL)</Label><Input value={productForm.imageLink || ""} onChange={e=>setProductForm({...productForm, imageLink: e.target.value})} placeholder="https://example.com/image.jpg" className="bg-black/40 border-white/10 text-white" /></div>
                     
                     {/* SEO Automation Block */}
                     <div className="bg-black/20 p-4 rounded-lg border border-[#9CF08B]/20 space-y-3 mt-4">
                        <Label className="text-[#9CF08B] flex items-center gap-2 text-xs uppercase tracking-widest mb-2"><Package className="w-3 h-3" /> SEO Configuration (Auto-Syncing)</Label>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">URL Slug</Label><Input value={productForm.slug || ""} onChange={e=>setProductForm({...productForm, slug: e.target.value})} placeholder="my-awesome-product" className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Title</Label><Input value={productForm.metaTitle || ""} onChange={e=>setProductForm({...productForm, metaTitle: e.target.value})} className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Description</Label><Textarea value={productForm.metaDescription || ""} onChange={e=>setProductForm({...productForm, metaDescription: e.target.value})} className="bg-black/40 border-white/10 text-white text-sm" rows={2} /></div>
                     </div>

                     <div className="flex items-center gap-3 pt-4"><Switch checked={productForm.published} onCheckedChange={c=>setProductForm({...productForm, published: c})} /><Label>Publish Live to Store</Label></div>
                     <div className="flex justify-end pt-4"><Button type="button" variant="outline" onClick={()=>setProductDialog(false)} className="mr-3 border-white/10">Cancel</Button><Button type="submit" className="bg-[#9CF08B] text-black hover:bg-white">{isSubmitting ? "Saving..." : "Save Product"}</Button></div>
                  </form>
               </DialogContent>
            </Dialog>

            {/* BLOG MODAL */}
            <Dialog open={blogDialog} onOpenChange={setBlogDialog}>
               <DialogContent className="max-w-2xl bg-[#111] border-white/10 text-white max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle className="text-2xl font-display">{editingId ? "Edit Article" : "Write Article"}</DialogTitle></DialogHeader>
                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                     <div className="space-y-1"><Label>Article Title</Label><Input value={blogForm.title || ""} onChange={e=>{
                        const val = e.target.value;
                        setBlogForm({...blogForm, title: val, slug: !blogForm.slug || blogForm.slug === generateSlug(blogForm.title||'') ? generateSlug(val) : blogForm.slug, metaTitle: !blogForm.metaTitle || blogForm.metaTitle === blogForm.title ? val : blogForm.metaTitle});
                     }} required className="bg-black/40 border-white/10 text-white text-lg font-medium" /></div>
                     <div className="space-y-1"><Label>Cover Image Link (URL)</Label><Input value={blogForm.coverImage || ""} onChange={e=>setBlogForm({...blogForm, coverImage: e.target.value})} placeholder="https://example.com/image.jpg" className="bg-black/40 border-white/10 text-white" /></div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1"><Label>Author Name</Label><Input value={blogForm.author || ""} onChange={e=>setBlogForm({...blogForm, author: e.target.value})} required className="bg-black/40 border-white/10 text-white" /></div>
                     </div>
                     <div className="space-y-1"><Label>Excerpt (Subheadline)</Label><Textarea value={blogForm.excerpt || ""} onChange={e=>{
                        const val = e.target.value;
                        setBlogForm({...blogForm, excerpt: val, metaDescription: !blogForm.metaDescription || blogForm.metaDescription === blogForm.excerpt ? val : blogForm.metaDescription});
                     }} required className="bg-black/40 border-white/10 text-white" rows={2} /></div>
                     <div className="space-y-1"><Label>Full Content (Markdown/HTML Support)</Label><Textarea value={blogForm.content || ""} onChange={e=>setBlogForm({...blogForm, content: e.target.value})} required className="bg-black/40 border-white/10 text-white font-mono text-sm" rows={12} /></div>
                     
                     {/* SEO Automation Block */}
                     <div className="bg-black/20 p-4 rounded-lg border border-[#9CF08B]/20 space-y-3 mt-4">
                        <Label className="text-[#9CF08B] flex items-center gap-2 text-xs uppercase tracking-widest mb-2"><BookOpen className="w-3 h-3" /> SEO Configuration (Auto-Syncing)</Label>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">URL Slug</Label><Input value={blogForm.slug || ""} onChange={e=>setBlogForm({...blogForm, slug: e.target.value})} className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Title</Label><Input value={blogForm.metaTitle || ""} onChange={e=>setBlogForm({...blogForm, metaTitle: e.target.value})} className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Description</Label><Textarea value={blogForm.metaDescription || ""} onChange={e=>setBlogForm({...blogForm, metaDescription: e.target.value})} className="bg-black/40 border-white/10 text-white text-sm" rows={2} /></div>
                     </div>

                     <div className="flex items-center gap-3 pt-4"><Switch checked={blogForm.published} onCheckedChange={c=>setBlogForm({...blogForm, published: c})} /><Label>Publish Live to Blog</Label></div>
                     <div className="flex justify-end pt-4"><Button type="button" variant="outline" onClick={()=>setBlogDialog(false)} className="mr-3 border-white/10">Cancel</Button><Button type="submit" className="bg-[#9CF08B] text-black hover:bg-white">{isSubmitting ? "Saving..." : "Save Article"}</Button></div>
                  </form>
               </DialogContent>
            </Dialog>

            {/* STORY MODAL */}
            <Dialog open={storyDialog} onOpenChange={setStoryDialog}>
               <DialogContent className="max-w-3xl bg-[#111] border-white/10 text-white max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle className="text-2xl font-display">{editingId ? "Edit Story" : "Write Story"}</DialogTitle></DialogHeader>
                  <form onSubmit={handleStorySubmit} className="space-y-4">
                     <div className="space-y-1"><Label>Client Story Title</Label><Input value={storyForm.title || ""} onChange={e=>{
                        const val = e.target.value;
                        setStoryForm({...storyForm, title: val, slug: !storyForm.slug || storyForm.slug === generateSlug(storyForm.title||'') ? generateSlug(val) : storyForm.slug, metaTitle: !storyForm.metaTitle || storyForm.metaTitle === storyForm.title ? val : storyForm.metaTitle});
                     }} required className="bg-black/40 border-white/10 text-white text-lg font-medium" /></div>
                     <div className="space-y-1"><Label>Cover Image Link (URL)</Label><Input value={storyForm.coverImage || ""} onChange={e=>setStoryForm({...storyForm, coverImage: e.target.value})} placeholder="https://example.com/image.jpg" className="bg-black/40 border-white/10 text-white" /></div>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1"><Label>Client Name</Label><Input value={storyForm.clientName || ""} onChange={e=>setStoryForm({...storyForm, clientName: e.target.value})} required className="bg-black/40 border-white/10 text-white" /></div>
                        <div className="space-y-1"><Label>Industry</Label><Input value={storyForm.industry || ""} onChange={e=>setStoryForm({...storyForm, industry: e.target.value})} required className="bg-black/40 border-white/10 text-white" /></div>
                     </div>

                     <div className="bg-black/30 p-4 rounded-lg border border-white/10 space-y-3">
                        <div className="flex items-center justify-between"><Label>Result Links (Gallery URLs)</Label><Button type="button" variant="outline" size="sm" onClick={()=>setStoryForm({...storyForm, resultImages: [...storyForm.resultImages, ""]})} className="border-white/10 bg-black/40 text-xs py-1"><ImagePlus className="w-3 h-3 mr-1" /> Add Link</Button></div>
                        {storyForm.resultImages.length === 0 ? <p className="text-xs text-zinc-500">No image links attached.</p> : (
                           <div className="space-y-2">
                             {storyForm.resultImages.map((url, i) => (
                               <div key={i} className="flex gap-2"><Input value={url} onChange={e => { const r = [...storyForm.resultImages]; r[i] = e.target.value; setStoryForm({...storyForm, resultImages: r}); }} className="bg-black/40 border-white/10 text-white h-8" placeholder="Image Link (URL)" /><Button type="button" variant="ghost" size="icon" onClick={() => setStoryForm({...storyForm, resultImages: storyForm.resultImages.filter((_, idx)=>idx!==i)})} className="h-8 w-8 text-red-400"><X className="w-3 h-3" /></Button></div>
                             ))}
                           </div>
                        )}
                     </div>

                     <div className="space-y-1"><Label>Excerpt Summary</Label><Textarea value={storyForm.excerpt || ""} onChange={e=>{
                        const val = e.target.value;
                        setStoryForm({...storyForm, excerpt: val, metaDescription: !storyForm.metaDescription || storyForm.metaDescription === storyForm.excerpt ? val : storyForm.metaDescription});
                     }} required className="bg-black/40 border-white/10 text-white" rows={2} /></div>
                     <div className="space-y-1"><Label>Full Content (Markdown/HTML Support)</Label><Textarea value={storyForm.content || ""} onChange={e=>setStoryForm({...storyForm, content: e.target.value})} required className="bg-black/40 border-white/10 text-white font-mono text-sm" rows={12} /></div>
                     
                     {/* SEO Automation Block */}
                     <div className="bg-black/20 p-4 rounded-lg border border-[#9CF08B]/20 space-y-3 mt-4">
                        <Label className="text-[#9CF08B] flex items-center gap-2 text-xs uppercase tracking-widest mb-2">SEO Configuration (Auto-Syncing)</Label>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">URL Slug</Label><Input value={storyForm.slug || ""} onChange={e=>setStoryForm({...storyForm, slug: e.target.value})} className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Title</Label><Input value={storyForm.metaTitle || ""} onChange={e=>setStoryForm({...storyForm, metaTitle: e.target.value})} className="bg-black/40 border-white/10 text-white h-8 text-sm" /></div>
                        <div className="space-y-1"><Label className="text-xs text-zinc-500">Meta Description</Label><Textarea value={storyForm.metaDescription || ""} onChange={e=>setStoryForm({...storyForm, metaDescription: e.target.value})} className="bg-black/40 border-white/10 text-white text-sm" rows={2} /></div>
                     </div>

                     <div className="flex items-center gap-3 pt-4"><Switch checked={storyForm.published} onCheckedChange={c=>setStoryForm({...storyForm, published: c})} /><Label>Publish Live</Label></div>
                     <div className="flex justify-end pt-4"><Button type="button" variant="outline" onClick={()=>setStoryDialog(false)} className="mr-3 border-white/10">Cancel</Button><Button type="submit" className="bg-[#9CF08B] text-black hover:bg-white">{isSubmitting ? "Saving..." : "Save Story"}</Button></div>
                  </form>
               </DialogContent>
            </Dialog>

          </div>
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;
