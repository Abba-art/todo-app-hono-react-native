import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Form, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TextAnimated } from "@/components/ui/Textanimated";
import { useTheme } from "@/hooks/useTheme";
import { AnimatedThemeToggle } from "@/components/ui/ButtonTheme";
import { AuthAPI } from "@/lib/api";
import { useNavigate } from "react-router-dom";

export default function FormSignUp() {
  const form = useForm<{ email: string; password: string }>();
  const { register, handleSubmit } = form;
  const { theme } = useTheme();
  const navigate = useNavigate();

  const onSubmit = async (data: { email: string; password: string }) => {
    try {
      const res = await AuthAPI.register(data.email, data.password);
      alert("Inscription réussie ✅");
      console.log(res.user);
      navigate("/signin"); 
    } catch (err) {
      alert("Erreur d’inscription ❌");
      console.error(err);
    }
  };

  return (
    <div className={`h-screen w-full flex items-center justify-center ${theme}`}>
      <AnimatedThemeToggle className="absolute top-0 left-0 m-2" />

      <Card className="bg-transparent backdrop-blur-[5px] max-w-sm w-full p-6">
        <CardHeader className="text-center space-y-2">
          <TextAnimated
            texts={["Créez votre compte", "et commencez maintenant"]}
            morphTime={1.5}
            cooldownTime={0.8}
            className="text-xl md:text-2xl m-2 p-2"
            textClassName="text-lg md:text-2xl font-semibold text-secondary"
          />
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <FormItem>
                <Label>Email</Label>
                <Input type="email" {...register("email", { required: true })} />
              </FormItem>

              <FormItem>
                <Label>Mot de passe</Label>
                <Input
                  type="password"
                  {...register("password", { required: true })}
                />
              </FormItem>

              <Button type="submit" className="mt-4 w-full">
                S'inscrire
              </Button>

              <Button
                type="button"
                variant="outline"
                className="mt-2 w-full"
                onClick={() => navigate("/signin")}
              >
                Déjà un compte ? Connectez-vous
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
