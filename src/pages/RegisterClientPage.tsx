import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

const RegisterClientPage = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', phone: '', email: '', city: '', district: '', password: '', confirmPassword: '', acceptTerms: false
  });
  const navigate = useNavigate();
  const cameroonCities = ['Douala', 'Yaoundé', 'Garoua', 'Bamenda', 'Bafoussam', 'Maroua', 'Ngaoundéré', 'Kribi', 'Ebolowa', 'Bertoua', 'Foumban', 'Kumbo', 'Mbalmayo', 'Bengui', 'Autre'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { alert('Les mots de passe ne correspondent pas'); return; }
    if (!formData.acceptTerms) { alert("Vous devez accepter les conditions."); return; }

    const payload = {
      name: formData.firstName + " " + formData.lastName,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      city_id: formData.city,
      district_id: formData.district,
      role: "client"
    };

    const response = await fetch("http://localhost/geo-handyman-backend/register.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(payload).toString(),
    });
    const data = await response.json();
    if (data.success) { alert("Inscription réussie !"); navigate("/client/dashboard"); }
    else { alert("Erreur : " + data.message); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Inscription Client</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div><Label>Nom</Label><Input value={formData.lastName} onChange={(e)=>setFormData({...formData,lastName:e.target.value})} required /></div>
              <div><Label>Prénom</Label><Input value={formData.firstName} onChange={(e)=>setFormData({...formData,firstName:e.target.value})} required /></div>
            </div>
            <Label>Téléphone</Label><Input value={formData.phone} onChange={(e)=>setFormData({...formData,phone:e.target.value})} required />
            <Label>Email</Label><Input type="email" value={formData.email} onChange={(e)=>setFormData({...formData,email:e.target.value})} required />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label>Ville</Label>
                <Select value={formData.city} onValueChange={(value)=>setFormData({...formData,city:value})}>
                  <SelectTrigger><SelectValue placeholder="Sélectionnez votre ville" /></SelectTrigger>
                  <SelectContent>{cameroonCities.map(c=><SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Quartier</Label><Input value={formData.district} onChange={(e)=>setFormData({...formData,district:e.target.value})} required /></div>
            </div>
            <Label>Mot de passe</Label><Input type="password" value={formData.password} onChange={(e)=>setFormData({...formData,password:e.target.value})} required />
            <Label>Confirmer le mot de passe</Label><Input type="password" value={formData.confirmPassword} onChange={(e)=>setFormData({...formData,confirmPassword:e.target.value})} required />
            <div className="flex items-center space-x-2">
              <Checkbox checked={formData.acceptTerms} onCheckedChange={(checked)=>setFormData({...formData,acceptTerms:!!checked})} required/>
              <Label>J'accepte les conditions</Label>
            </div>
            <Button type="submit" className="w-full bg-primary text-white">S'inscrire</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterClientPage;
