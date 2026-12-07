import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { changePin, getSettings, updateSettings } from "@/lib/shop/api";
import { readAdminPin, writeAdminPin } from "@/lib/shop/admin-session";
import { useI18n } from "@/lib/shop/i18n";
import type { ShopSettings } from "@/lib/shop/types";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/shop")({
  component: ShopSettingsPage,
});

function ShopSettingsPage() {
  const { t } = useI18n();
  const [form, setForm] = useState<ShopSettings | null>(null);
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    void getSettings().then(setForm);
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    const pin = readAdminPin();
    if (!pin || !form) return;
    setPending(true);
    try {
      await updateSettings({ data: { pin, settings: form } });
      toast.success(t.saved);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.wrongPin);
    } finally {
      setPending(false);
    }
  }

  async function onChangePin(e: FormEvent) {
    e.preventDefault();
    const pin = readAdminPin();
    if (!pin) return;
    setPending(true);
    try {
      await changePin({ data: { pin: oldPin || pin, newPin } });
      writeAdminPin(newPin);
      setOldPin("");
      setNewPin("");
      toast.success(t.saved);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.wrongPin);
    } finally {
      setPending(false);
    }
  }

  if (!form) return <div className="h-40 animate-pulse rounded-xl bg-primary-soft" />;

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <h1 className="text-xl font-semibold tracking-tight">{t.shopSettings}</h1>
      <form onSubmit={save} className="space-y-4 rounded-2xl bg-surface p-4 shadow-card sm:p-6">
        <Field label={t.phone}>
          <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </Field>
        <Field label={t.whatsappNo}>
          <Input
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
          />
        </Field>
        <Field label={`${t.address} (EN)`}>
          <Input
            value={form.address_en}
            onChange={(e) => setForm({ ...form, address_en: e.target.value })}
          />
        </Field>
        <Field label={`${t.address} (বাং)`}>
          <Input
            value={form.address_bn}
            onChange={(e) => setForm({ ...form, address_bn: e.target.value })}
          />
        </Field>
        <Field label={`${t.hours} (EN)`}>
          <Input
            value={form.hours_en}
            onChange={(e) => setForm({ ...form, hours_en: e.target.value })}
          />
        </Field>
        <Field label={`${t.hours} (বাং)`}>
          <Input
            value={form.hours_bn}
            onChange={(e) => setForm({ ...form, hours_bn: e.target.value })}
          />
        </Field>
        <Field label={`${t.tagline} (EN)`}>
          <Textarea
            value={form.tagline_en}
            onChange={(e) => setForm({ ...form, tagline_en: e.target.value })}
          />
        </Field>
        <Field label={`${t.tagline} (বাং)`}>
          <Textarea
            value={form.tagline_bn}
            onChange={(e) => setForm({ ...form, tagline_bn: e.target.value })}
          />
        </Field>
        <Button type="submit" disabled={pending}>
          {pending ? t.saving : t.save}
        </Button>
      </form>

      <form onSubmit={onChangePin} className="space-y-4 rounded-2xl bg-surface p-4 shadow-card sm:p-6">
        <h2 className="font-semibold">{t.changePin}</h2>
        <Field label={t.oldPin}>
          <Input
            type="password"
            value={oldPin}
            onChange={(e) => setOldPin(e.target.value)}
            required
          />
        </Field>
        <Field label={t.newPin}>
          <Input
            type="password"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value)}
            minLength={4}
            required
          />
        </Field>
        <Button type="submit" variant="secondary" disabled={pending}>
          {t.changePin}
        </Button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <Label>{label}</Label>
      {children}
    </label>
  );
}
