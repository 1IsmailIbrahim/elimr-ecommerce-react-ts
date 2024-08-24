import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletCards } from "lucide-react";

const PaymentMethods = () => {
  const staticPaymentMethods = [
    { type: "Credit Card", number: "**** **** **** 1234", expiration: "12/24" },
    { type: "PayPal", email: "user@example.com" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          {staticPaymentMethods.length > 0 ? (
            staticPaymentMethods.map((method, index) => (
              <div key={index} className="border-b py-4">
                <div className="flex items-center gap-2">
                  <WalletCards className="h-5 w-5" />
                  <div className="font-medium">{method.type}</div>
                </div>
                {method.number && (
                  <div className="text-muted-foreground">
                    Card Number: {method.number}
                  </div>
                )}
                {method.expiration && (
                  <div className="text-muted-foreground">
                    Expiration: {method.expiration}
                  </div>
                )}
                {method.email && (
                  <div className="text-muted-foreground">
                    Email: {method.email}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div>No payment methods found.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PaymentMethods;
