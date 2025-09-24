import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ReservationPage = () => {
  const query = useQuery();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    service: query.get("service") || "",
    provider: query.get("provider") || "",
    date: "",
    message: "",
    name: "",
    phone: "",
    email: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici tu enverras la réservation vers ton backend plus tard
    setSuccess(true);
    setTimeout(() => {
      navigate("/client/dashboard");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center py-10 px-2">
      <Card className="w-full max-w-lg shadow-xl border-0">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-primary mb-2">Réserver un service</h2>
          <p className="mb-6 text-muted-foreground">
            Remplis ce formulaire pour réserver un service auprès d’un prestataire.
          </p>
          {success ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">✅</div>
              <div className="text-lg font-semibold text-primary mb-2">Réservation envoyée !</div>
              <div className="text-muted-foreground">Vous serez recontacté rapidement.</div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <Label>Service</Label>
                <Input
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  disabled={!!form.service}
                  placeholder="Service à réserver"
                />
              </div>
              {form.provider && (
                <div>
                  <Label>Prestataire</Label>
                  <Input
                    name="provider"
                    value={form.provider}
                    disabled
                  />
                </div>
              )}
              <div>
                <Label>Date souhaitée</Label>
                <Input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label>Votre nom</Label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom complet"
                />
              </div>
              <div>
                <Label>Téléphone</Label>
                <Input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="Numéro de téléphone"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="Votre adresse email"
                />
              </div>
              <div>
                <Label>Message (optionnel)</Label>
                <Textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décris ton besoin, question, etc."
                  rows={3}
                />
              </div>
              <Button type="submit" className="w-full h-12 bg-primary text-primary-foreground font-semibold rounded-full">
                Envoyer la réservation
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ReservationPage;