import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LoginProviderPage = () => {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async(e:React.FormEvent)=>{
    e.preventDefault();
    const payload={email,password};
    const response = await fetch("http://localhost/geo-handyman-backend/login.php",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(payload).toString()});
    const data = await response.json();
    console.log(data);
    if(data.success){alert("Connexion réussie !");navigate("/provider/dashboard");}
    else{alert("Erreur : "+data.message);}
  }

  return(
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center"><CardTitle>Connexion Prestataire</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <Label>Email</Label><Input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <Label>Mot de passe</Label><Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
            <Button type="submit" className="w-full bg-orange text-white">Se connecter</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginProviderPage;
