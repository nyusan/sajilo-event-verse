
import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get redirect path from location state or default to home
  const from = location.state?.from || "/";

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsLoading(true);
      await login(data.email, data.password);
      navigate(from);
    } catch (error) {
      // Error is already handled in the AuthContext
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2">
            <Ticket className="h-8 w-8 text-sajilo-primary" />
            <span className="text-2xl font-bold text-sajilo-secondary">SajiloBooking</span>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-gray-500 mt-1">Sign in to your account</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="name@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </Form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">Don't have an account?</span>{" "}
            <Link to="/register" className="text-sajilo-primary font-semibold hover:underline">
              Sign up
            </Link>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500 text-center mb-2">Demo Accounts</div>
            <div className="grid grid-cols-1 gap-2">
              <div 
                className="p-2 bg-gray-50 rounded border text-xs cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  form.setValue("email", "admin@sajilo.com");
                  form.setValue("password", "admin123");
                  toast.info("Admin credentials filled, click Sign In to continue");
                }}
              >
                <div className="font-semibold">Admin</div>
                <div>admin@sajilo.com / admin123</div>
              </div>
              <div 
                className="p-2 bg-gray-50 rounded border text-xs cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  form.setValue("email", "artist@sajilo.com");
                  form.setValue("password", "artist123");
                  toast.info("Artist credentials filled, click Sign In to continue");
                }}
              >
                <div className="font-semibold">Artist</div>
                <div>artist@sajilo.com / artist123</div>
              </div>
              <div 
                className="p-2 bg-gray-50 rounded border text-xs cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  form.setValue("email", "user@sajilo.com");
                  form.setValue("password", "user123");
                  toast.info("User credentials filled, click Sign In to continue");
                }}
              >
                <div className="font-semibold">Regular User</div>
                <div>user@sajilo.com / user123</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
