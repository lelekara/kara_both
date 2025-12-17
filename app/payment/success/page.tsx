// app/payment/success/page.tsx
import Link from "next/link";
import { CheckCircle, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-orange-50 via-white to-pink-50">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm text-center">
          <CardHeader className="flex flex-col items-center space-y-4 pb-2">
            <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mb-2 animate-in zoom-in duration-500">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-extrabold text-green-700">
              Paiement Réussi !
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600 text-lg">
              Merci ! Votre événement est maintenant passé en mode{" "}
              <span className="font-bold text-pink-500">PRO</span>.
            </p>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100 text-sm text-green-800">
              <p>✅ Quota de photos illimité activé</p>
              <p>✅ Stockage permanent activé</p>
              <p>✅ Téléchargement ZIP débloqué</p>
            </div>
            <p className="text-sm text-gray-500">
              Un email de confirmation vous a été envoyé par Stripe.
            </p>
          </CardContent>
          <CardFooter className="flex flex-col gap-3 pt-4">
            <Link href="/evenement/all" className="w-full">
              <Button
                className="w-full h-12 text-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 shadow-lg"
              >
                Retourner à mes événements
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/" className="w-full">
              <Button variant="outline" className="w-full">
                <Home className="mr-2 h-4 w-4" />
                Retour à l'accueil
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}