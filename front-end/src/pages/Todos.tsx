"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TextAnimated } from "@/components/ui/Textanimated";
import { Save, Trash2, CheckCircle2, Info } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { AnimatedThemeToggle } from "@/components/ui/ButtonTheme";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Form, FormItem } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { TodosAPI } from "@/lib/api";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner"; 

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export default function Todos() {
  const { theme } = useTheme();
const handleLogout = () => {
  localStorage.removeItem("accessToken");
  window.location.href = "/signin";
};

  const form = useForm();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Fonction pour afficher un toast
  const showToast = (message: string, type: "success" | "error" | "info") => {
    if (type === "success") {
      toast.success(message);
    } else if (type === "error") {
      toast.error(message);
    } else {
      toast(message);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const data = await TodosAPI.getAll();
        setTodos(data);
      } catch (err) {
        showToast("Erreur lors du chargement des todos", "error");
        console.error(err);
      }
    })();
  }, []);

  const addTodo = async () => {
    if (!task.trim()) return;
    try {
      const newTodo = await TodosAPI.create(task);
      setTodos((prev) => [...prev, newTodo]);
      setTask("");
      showToast("Tâche ajoutée ✅", "success");
    } catch (err) {
      showToast("Erreur lors de l’ajout", "error");
      console.error(err);
    }
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    try {
      await TodosAPI.updateStatus(id, !completed);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
      showToast(
        !completed ? "Tâche marquée comme terminée " : "Tâche réouverte ⏳",
        "success"
      );
    } catch (err) {
      showToast("Erreur lors du changement de statut", "error");
      console.error(err);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await TodosAPI.delete(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      if (selectedTodo?.id === id) {
        setIsOpen(false);
        setSelectedTodo(null);
      }
      showToast("Tâche supprimée 🗑️", "success");
    } catch (err) {
      showToast("Erreur lors de la suppression", "error");
      console.error(err);
    }
  };

  const openDetails = (todo: Todo) => {
    setSelectedTodo(todo);
    setIsOpen(true);
  };

  return (
    <div className={`w-full h-screen flex justify-center items-center ${theme}`}>
      <AnimatedThemeToggle className="absolute top-0 left-0 m-2" />
<Button
  variant="outline"
  size="sm"
  onClick={handleLogout}
  className="absolute top-2 right-2"
>
  Déconnexion
</Button>

      <Card className="bg-transparent backdrop-blur-[5px] max-w-sm w-full p-6">
        <CardHeader className="flex flex-col justify-center gap-2 w-full text-center items-center">
          <TextAnimated
            texts={["Ajouter", "une", "tâche"]}
            morphTime={3}
            cooldownTime={1.5}
            className="text-xl md:text-2xl m-2 p-2"
            textClassName="text-lg md:text-2xl font-semibold text-secondary"
          />
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Form {...form}>
            <FormItem>
              <Label className="text-accent text-sm">Nouvelle tâche</Label>
              <div className="flex gap-2 mt-1">
                <Input
                  placeholder="Entrez une tâche..."
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="text-accent"
                />
                <Button onClick={addTodo} className="flex gap-2 items-center">
                  <Save size={18} /> Ajouter
                </Button>
              </div>
            </FormItem>
          </Form>

          <div className="mt-4 space-y-2 max-h-[250px] overflow-y-auto">
            {todos.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center">
                Aucune tâche pour l’instant ✨
              </p>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex justify-between items-center p-2 rounded-md border border-border transition-colors hover:bg-accent/10 ${
                    todo.completed ? "opacity-60" : ""
                  }`}
                >
                  <span
                    onClick={() => openDetails(todo)}
                    className={`cursor-pointer flex-1 text-accent truncate ${
                      todo.completed ? "line-through text-muted-foreground" : ""
                    }`}
                  >
                    {todo.title}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => toggleTodo(todo.id, todo.completed)}
                      title="Marquer comme terminé"
                    >
                      <CheckCircle2
                        size={18}
                        className={`${
                          todo.completed ? "text-green-500" : "text-accent"
                        }`}
                      />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => openDetails(todo)}
                      title="Détails"
                    >
                      <Info size={18} className="text-blue-400" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteTodo(todo.id)}
                      title="Supprimer"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="backdrop-blur-[6px] bg-background/70">
          <DialogHeader>
            <DialogTitle>Détails de la tâche</DialogTitle>
            <DialogDescription>
              Consultez ou modifiez les informations de votre tâche.
            </DialogDescription>
          </DialogHeader>

          {selectedTodo && (
            <div className="space-y-3 mt-3">
              <div>
                <Label className="text-sm text-accent">Titre</Label>
                <Input
                  value={selectedTodo.title}
                  onChange={(e) =>
                    setSelectedTodo({ ...selectedTodo, title: e.target.value })
                  }
                  className="text-accent"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-accent">
                  Créé le : <b>{new Date(selectedTodo.createdAt).toLocaleDateString()}</b>
                </span>
                <span className="text-sm text-accent">
                  État : <b>{selectedTodo.completed ? "Terminé " : "En cours "}</b>
                </span>
              </div>
            </div>
          )}

          <DialogFooter className="flex justify-between mt-4">
            <Button
              variant="secondary"
              onClick={() =>
                selectedTodo &&
                toggleTodo(selectedTodo.id, selectedTodo.completed)
              }
            >
              {selectedTodo?.completed
                ? "Marquer comme non terminé"
                : "Marquer comme terminé"}
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedTodo && deleteTodo(selectedTodo.id)}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Toaster */}
      <Toaster />
    </div>
  );
}
