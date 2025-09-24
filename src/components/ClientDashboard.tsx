import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, CalendarCheck, MessageCircle, Star, LogOut } from "lucide-react";

const ClientDashboard = () => {
  // Exemple de données fictives
  const [user] = useState({
    name: "Ngomna etienne",
    city: "Cité U",
    email: "ngomna.etienne@email.com",
    phone: "+237 6 57 25 36 25",
  });

  const [stats] = useState({
    reservations: 3,
    messages: 2,
    avis: 1,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-orange-100 to-white p-0 m-0">
      <div className="max-w-5xl mx-auto py-10 px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-primary rounded-full p-3 shadow-lg">
              <User className="text-white w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-1">Bienvenue, {user.name} !</h2>
              <p className="text-muted-foreground">{user.city} | {user.email}</p>
            </div>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-2 mt-4 md:mt-0 flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Déconnexion
          </Button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="flex flex-col items-center p-6 bg-white/80 shadow-md hover:shadow-xl transition">
            <CalendarCheck className="text-primary w-8 h-8 mb-2" />
            <div className="text-3xl font-bold text-primary">{stats.reservations}</div>
            <div className="text-muted-foreground">Réservations</div>
          </Card>
          <Card className="flex flex-col items-center p-6 bg-white/80 shadow-md hover:shadow-xl transition">
            <MessageCircle className="text-orange-500 w-8 h-8 mb-2" />
            <div className="text-3xl font-bold text-orange-500">{stats.messages}</div>
            <div className="text-muted-foreground">Messages</div>
          </Card>
          <Card className="flex flex-col items-center p-6 bg-white/80 shadow-md hover:shadow-xl transition">
            <Star className="text-yellow-400 w-8 h-8 mb-2" />
            <div className="text-3xl font-bold text-yellow-400">{stats.avis}</div>
            <div className="text-muted-foreground">Avis</div>
          </Card>
        </div>

        {/* Actions principales */}
        <div className="flex flex-col md:flex-row gap-6 justify-center mb-10">
          <Button className="bg-primary hover:bg-primary-700 text-white rounded-full px-8 py-4 text-lg font-semibold shadow-lg transition">
            Réserver un service
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-4 text-lg font-semibold shadow-lg transition">
            Voir mes réservations
          </Button>
          <Button className="bg-yellow-400 hover:bg-yellow-500 text-primary rounded-full px-8 py-4 text-lg font-semibold shadow-lg transition">
            Laisser un avis
          </Button>
        </div>

        {/* Historique des réservations (exemple) */}
        <div className="bg-white/90 rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-primary mb-4">Historique de vos réservations</h3>
          <ul className="divide-y divide-orange-100">
            <li className="py-3 flex justify-between items-center">
              <span className="font-semibold text-primary">Plomberie</span>
              <span className="text-muted-foreground">12/08/2025</span>
              <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs">Confirmée</span>
            </li>
            <li className="py-3 flex justify-between items-center">
              <span className="font-semibold text-primary">Électricité</span>
              <span className="text-muted-foreground">02/08/2025</span>
              <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs">En attente</span>
            </li>
            <li className="py-3 flex justify-between items-center">
              <span className="font-semibold text-primary">Ménage</span>
              <span className="text-muted-foreground">28/07/2025</span>
              <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs">Terminée</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;