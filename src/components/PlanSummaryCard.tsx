import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  description: string;
  priceUSD: number;
  category: "Education" | "Professional";
  isTrial?: boolean;
  trialDuration?: number;
  trialMaxQCM?: number;
  trialMaxTests?: number;
  trialMaxParticipants?: number;
  trialAnalyticsEnabled?: boolean;
  trialRecruitmentEnabled?: boolean;
  yearlyDiscountPercent?: number;
  features: string[];
}

interface PlanSummaryCardProps {
  plan: Plan;
}

function getYearlyPrice(price: number, discountPercent: number) {
  const discounted = price * (1 - discountPercent / 100);
  return discounted.toFixed(2);
}

export function PlanSummaryCard({ plan }: PlanSummaryCardProps) {
  return (
    <Card className="h-fit sticky top-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">
            {plan.isTrial ? "Free Trial" : plan.name}
          </CardTitle>
          <Badge variant={plan.category === "Education" ? "default" : "secondary"}>
            {plan.category}
          </Badge>
        </div>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pricing Section */}
        {plan.isTrial ? (
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">Free</div>
            <p className="text-sm text-muted-foreground">
              {plan.trialDuration} days trial - No credit card required
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-3xl font-bold">${plan.priceUSD}/month</div>
            {plan.yearlyDiscountPercent && (
              <p className="text-sm text-muted-foreground">
                ${getYearlyPrice(plan.priceUSD, plan.yearlyDiscountPercent)}/month{" "}
                <span className="opacity-70">(billed yearly)</span>
              </p>
            )}
          </div>
        )}

        {/* Trial Limitations */}
        {plan.isTrial && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Trial Includes:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Up to {plan.trialMaxParticipants} participants</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>{plan.trialMaxTests} active test{plan.trialMaxTests !== 1 ? 's' : ''}</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>{plan.trialMaxQCM} QCM questions</span>
              </li>
              <li className="flex items-start gap-2">
                {plan.trialAnalyticsEnabled ? (
                  <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                ) : (
                  <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                )}
                <span className={!plan.trialAnalyticsEnabled ? "text-muted-foreground" : ""}>
                  Analytics
                </span>
              </li>
              <li className="flex items-start gap-2">
                {plan.trialRecruitmentEnabled ? (
                  <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                ) : (
                  <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                )}
                <span className={!plan.trialRecruitmentEnabled ? "text-muted-foreground" : ""}>
                  Recruitment Tests
                </span>
              </li>
            </ul>
          </div>
        )}

        {/* Features */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">
            {plan.isTrial ? "What you'll get:" : "Features:"}
          </h4>
          <ul className="space-y-2 text-sm">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
