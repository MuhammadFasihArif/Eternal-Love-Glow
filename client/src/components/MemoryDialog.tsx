import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, ImageIcon, Edit, Eye } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUpdateMemory } from "@/hooks/use-love-data";
import type { Memory } from "@shared/schema";

const memoryFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    date: z.string().optional(),
    imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    order: z.number().optional(),
});

type MemoryFormData = z.infer<typeof memoryFormSchema>;

interface MemoryDialogProps {
    memory: Memory | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function MemoryDialog({ memory, open, onOpenChange }: MemoryDialogProps) {
    const [mode, setMode] = useState<"view" | "edit">("view");
    const updateMemory = useUpdateMemory();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<MemoryFormData>({
        resolver: zodResolver(memoryFormSchema),
        values: memory
            ? {
                title: memory.title,
                description: memory.description,
                date: memory.date || "",
                imageUrl: memory.imageUrl || "",
                order: memory.order || 0,
            }
            : undefined,
    });

    const onSubmit = async (data: MemoryFormData) => {
        if (!memory) return;

        await updateMemory.mutateAsync({
            id: memory.id,
            data: {
                title: data.title,
                description: data.description,
                date: data.date || null,
                imageUrl: data.imageUrl || null,
                order: data.order,
            },
        });

        setMode("view");
        onOpenChange(false);
    };

    const handleClose = () => {
        setMode("view");
        reset();
        onOpenChange(false);
    };

    if (!memory) return null;

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-serif">Memory Details</DialogTitle>
                </DialogHeader>

                <Tabs value={mode} onValueChange={(v) => setMode(v as "view" | "edit")} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="view" className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            View
                        </TabsTrigger>
                        <TabsTrigger value="edit" className="flex items-center gap-2">
                            <Edit className="w-4 h-4" />
                            Edit
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="view" className="space-y-6 mt-6">
                        {memory.imageUrl && (
                            <div className="aspect-video rounded-lg overflow-hidden">
                                <img
                                    src={memory.imageUrl}
                                    alt={memory.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        <div className="space-y-4">
                            {memory.date && (
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="w-4 h-4" />
                                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                                        {memory.date}
                                    </span>
                                </div>
                            )}

                            <div>
                                <h3 className="text-2xl font-serif font-bold mb-2">{memory.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{memory.description}</p>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="edit" className="mt-6">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    {...register("title")}
                                    placeholder="Memory title"
                                    className={errors.title ? "border-red-500" : ""}
                                />
                                {errors.title && (
                                    <p className="text-sm text-red-500">{errors.title.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    {...register("description")}
                                    placeholder="Share the details of this memory..."
                                    rows={4}
                                    className={errors.description ? "border-red-500" : ""}
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-500">{errors.description.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="date">Date</Label>
                                <Input
                                    id="date"
                                    {...register("date")}
                                    placeholder="e.g., Summer 2024, Day 1, Forever"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="imageUrl" className="flex items-center gap-2">
                                    <ImageIcon className="w-4 h-4" />
                                    Image URL
                                </Label>
                                <Input
                                    id="imageUrl"
                                    {...register("imageUrl")}
                                    placeholder="https://example.com/image.jpg"
                                    type="url"
                                    className={errors.imageUrl ? "border-red-500" : ""}
                                />
                                {errors.imageUrl && (
                                    <p className="text-sm text-red-500">{errors.imageUrl.message}</p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    Paste a URL to an image (e.g., from Unsplash, Google Photos, etc.)
                                </p>
                            </div>

                            <div className="flex gap-3 justify-end pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setMode("view")}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? "Saving..." : "Save Changes"}
                                </Button>
                            </div>
                        </form>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}
