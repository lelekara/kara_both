// app/payment/cancel/page.tsx
import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md shadow-lg text-center">
        <CardHeader className="flex flex-col items-center">
          <XCircle className="h-16 w-16 text-red-500 mb-4" />
          <CardTitle className="text-2xl text-red-600">Paiement Annulé</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-gray-600">
            Le processus de paiement a été interrompu. Aucun montant n'a été débité.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/evenement/all">
              <Button variant="default">Retour aux événements</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}