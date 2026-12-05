import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLogInMutation } from "@/app/features/authSlice";
import { isDemo } from "@/app/baseQuery";
import { resetApis } from "@/app/store";
import AuthLayout from "@/components/auth/AuthLayout";
import Field from "@/components/auth/Field";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { DEMO_ACCOUNTS } from "@/mock/server";
import { getErrorMessage } from "@/lib/format";
import { setSession } from "@/lib/session";

const LoginPage = () => {
  const [login, { isLoading }] = useLogInMutation();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

  const signIn = async (values: { email: string; password: string }) => {
    try {
      const result = await login(values).unwrap();
      resetApis();
      setSession(result.token, result.data);
      toast({ title: `Welcome back, ${result.data.name.split(" ")[0]}`, variant: "success" });
      navigate(result.data.role === "admin" ? "/dashboard" : from ?? "/", { replace: true });
    } catch (err) {
      toast({ title: getErrorMessage(err, "Incorrect email or password"), variant: "destructive" });
    }
  };

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Enter a valid email").required("Email is required"),
      password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
    }),
    onSubmit: signIn,
  });

  const err = (k: "email" | "password") => formik.touched[k] && formik.errors[k];

  return (
    <AuthLayout
      title="Welcome back"
      subtitle={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-foreground underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={formik.handleSubmit} noValidate>
        <Field label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={err("email")} {...formik.getFieldProps("email")} />
        <Field label="Password" type="password" autoComplete="current-password" error={err("password")} {...formik.getFieldProps("password")} />
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      {isDemo && (
        <div className="mt-8 rounded-lg border border-dashed p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Demo accounts</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Button variant="outline" disabled={isLoading} onClick={() => signIn(DEMO_ACCOUNTS.customer)}>
              Continue as customer
            </Button>
            <Button variant="outline" disabled={isLoading} onClick={() => signIn(DEMO_ACCOUNTS.admin)}>
              Continue as admin
            </Button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};

export default LoginPage;
