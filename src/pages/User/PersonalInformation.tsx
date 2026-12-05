import { FormEvent, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useChangeMyPasswordMutation, useGetUserQuery, useUpdateUserMutation } from "@/app/features/userSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import Section from "@/components/User/Section";
import { getErrorMessage } from "@/lib/format";
import { SessionUser, setSession, updateSessionUser } from "@/lib/session";

const PersonalInformation = () => {
  const { toast } = useToast();
  const { data, isLoading } = useGetUserQuery();
  const [updateUser, { isLoading: saving }] = useUpdateUserMutation();
  const [changePassword, { isLoading: changing }] = useChangeMyPasswordMutation();
  const user = data?.data;

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [pw, setPw] = useState({ currentPassword: "", password: "", passwordConfirm: "" });
  const [showPw, setShowPw] = useState(false);

  useEffect(() => {
    if (user) setForm({ name: user.name ?? "", email: user.email ?? "", phone: user.phone ?? "" });
  }, [user]);

  const dirty = !!user && (form.name !== user.name || form.email !== user.email || form.phone !== (user.phone ?? ""));

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const patch: Partial<typeof form> = {};
    (Object.keys(form) as (keyof typeof form)[]).forEach((k) => {
      if (form[k] !== (user[k] ?? "")) patch[k] = form[k];
    });
    try {
      await updateUser(patch).unwrap();
      updateSessionUser(patch);
      toast({ title: "Profile updated", variant: "success" });
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't update your profile"), variant: "destructive" });
    }
  };

  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (pw.password.length < 6) return toast({ title: "Use at least 6 characters", variant: "warning" });
    if (pw.password !== pw.passwordConfirm) return toast({ title: "The new passwords don't match", variant: "warning" });
    try {
      const res = (await changePassword(pw).unwrap()) as unknown as { token?: string; data?: SessionUser } | undefined;
      if (res?.token && res.data) setSession(res.token, res.data);
      setPw({ currentPassword: "", password: "", passwordConfirm: "" });
      toast({ title: "Password changed", variant: "success" });
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't change your password"), variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const PwToggle = (
    <button
      type="button"
      onClick={() => setShowPw((s) => !s)}
      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
      aria-label={showPw ? "Hide passwords" : "Show passwords"}
    >
      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <div className="space-y-6">
      <Section title="Personal details" description="This is how we'll reach you about your orders.">
        <form onSubmit={saveProfile} className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01012345678" />
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" disabled={!dirty || saving}>
              {saving ? "Saving…" : "Save changes"}
            </Button>
            {dirty && (
              <Button type="button" variant="ghost" onClick={() => user && setForm({ name: user.name, email: user.email, phone: user.phone ?? "" })}>
                Discard
              </Button>
            )}
          </div>
        </form>
      </Section>

      <Section title="Password" description="Use at least 6 characters.">
        <form onSubmit={savePassword} className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-1.5 sm:col-span-2 sm:max-w-[calc(50%-10px)]">
            <Label htmlFor="current">Current password</Label>
            <div className="relative">
              <Input
                id="current"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                value={pw.currentPassword}
                onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })}
                className="pr-10"
              />
              {PwToggle}
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="new">New password</Label>
            <Input id="new" type={showPw ? "text" : "password"} autoComplete="new-password" value={pw.password} onChange={(e) => setPw({ ...pw, password: e.target.value })} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="confirm">Confirm new password</Label>
            <Input id="confirm" type={showPw ? "text" : "password"} autoComplete="new-password" value={pw.passwordConfirm} onChange={(e) => setPw({ ...pw, passwordConfirm: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="outline" disabled={changing || !pw.currentPassword || !pw.password}>
              {changing ? "Updating…" : "Update password"}
            </Button>
          </div>
        </form>
      </Section>
    </div>
  );
};

export default PersonalInformation;
