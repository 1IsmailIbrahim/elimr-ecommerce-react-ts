import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSignUpMutation } from "@/app/features/authSlice";
import { resetApis } from "@/app/store";
import AuthLayout from "@/components/auth/AuthLayout";
import Field from "@/components/auth/Field";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { getErrorMessage } from "@/lib/format";
import { setSession } from "@/lib/session";

const RegisterPage = () => {
  const [signUp, { isLoading }] = useSignUpMutation();
  const { toast } = useToast();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", email: "", phone: "", password: "", passwordConfirm: "" },
    validationSchema: Yup.object({
      name: Yup.string().min(3, "At least 3 characters").required("Name is required"),
      email: Yup.string().email("Enter a valid email").required("Email is required"),
      phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "Use an Egyptian mobile number, e.g. 01012345678"),
      password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
      passwordConfirm: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords don't match")
        .required("Please confirm your password"),
    }),
    onSubmit: async (values) => {
      try {
        const result = await signUp(values).unwrap();
        resetApis();
        setSession(result.token, result.data);
        toast({ title: "Your account is ready", variant: "success" });
        navigate("/", { replace: true });
      } catch (err) {
        toast({ title: getErrorMessage(err, "Couldn't create your account"), variant: "destructive" });
      }
    },
  });

  type Key = keyof typeof formik.values;
  const err = (k: Key) => formik.touched[k] && formik.errors[k];

  return (
    <AuthLayout
      title="Create an account"
      subtitle={
        <>
          Already have one?{" "}
          <Link to="/login" className="font-semibold text-foreground underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={formik.handleSubmit} noValidate>
        <Field className="sm:col-span-2" label="Full name" autoComplete="name" error={err("name")} {...formik.getFieldProps("name")} />
        <Field label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={err("email")} {...formik.getFieldProps("email")} />
        <Field label="Phone (optional)" type="tel" autoComplete="tel" placeholder="01012345678" error={err("phone")} {...formik.getFieldProps("phone")} />
        <Field label="Password" type="password" autoComplete="new-password" error={err("password")} {...formik.getFieldProps("password")} />
        <Field label="Confirm password" type="password" autoComplete="new-password" error={err("passwordConfirm")} {...formik.getFieldProps("passwordConfirm")} />
        <Button type="submit" size="lg" className="w-full sm:col-span-2" disabled={isLoading}>
          {isLoading ? "Creating account…" : "Create account"}
        </Button>
        <p className="text-xs text-muted-foreground sm:col-span-2">By creating an account you agree to receive order updates by email.</p>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
