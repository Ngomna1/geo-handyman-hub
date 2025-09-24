import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const services = [
  "Électricité", "Plomberie", "Ménage à domicile", "Jardinage & Entretien",
  "Dépannage Informatique", "Réparation chauffe-eau", "Maçonnerie", "Mécanique auto"
];

const ServicesPage = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Nos Services</h1>
      <ul className="space-y-4">
        {services.map(service => (
          <li key={service} className="flex justify-between items-center bg-white rounded shadow p-4">
            <span>{service}</span>
            <Button onClick={() => navigate(`/reservation?service=${encodeURIComponent(service)}`)}>
              Réserver
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServicesPage;