import { useState } from "react";
import { Plus, Edit, Trash2, Check, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  priceDZD: number;
  priceUSD: number;
  currency: string;
  interval: "month" | "year";
  features: string[];
  popular: boolean;
  active: boolean;
  category: "Education" | "Professional";
  isTrial?: boolean;
  trialDuration?: number;
  trialMaxQCM?: number;
  trialMaxTests?: number;
  trialMaxParticipants?: number;
  trialAnalyticsEnabled?: boolean;
  trialRecruitmentEnabled?: boolean;
  trialRestrictions?: string;
  yearlyDiscountPercent?: number;
  maxTests?: number;
  maxParticipants?: number;
  maxTeamMembers?: number;
  annualDiscount?: number;
  modules?: {
    masterData: boolean;
    qcmBuilder: boolean;
    sessionManagement: boolean;
    analytics: boolean;
    recruitmentTests: boolean;
    participantManagement: boolean;
    certificates: boolean;
    financeAccess: boolean;
    supportAccess: boolean;
    customBranding: boolean;
  };
}

const mockPlans: Plan[] = [
  {
    id: "trial-edu",
    name: "Education Trial",
    description: "Try LightTest for free - perfect for educators",
    price: 0,
    priceDZD: 0,
    priceUSD: 0,
    currency: "USD",
    interval: "month",
    category: "Education",
    isTrial: true,
    trialDuration: 14,
    trialMaxQCM: 30,
    trialMaxTests: 1,
    trialMaxParticipants: 10,
    trialAnalyticsEnabled: false,
    trialRecruitmentEnabled: false,
    features: ["14-day free trial", "Up to 10 participants", "1 active test", "30 QCM questions", "Email support"],
    popular: false,
    active: true,
  },
  {
    id: "trial-pro",
    name: "Professional Trial",
    description: "Try our professional features risk-free",
    price: 0,
    priceDZD: 0,
    priceUSD: 0,
    currency: "USD",
    interval: "month",
    category: "Professional",
    isTrial: true,
    trialDuration: 14,
    trialMaxQCM: 50,
    trialMaxTests: 2,
    trialMaxParticipants: 25,
    trialAnalyticsEnabled: true,
    trialRecruitmentEnabled: true,
    features: ["14-day free trial", "Up to 25 participants", "2 active tests", "50 QCM questions", "Basic analytics", "Recruitment tests"],
    popular: false,
    active: true,
  },
  {
    id: "1",
    name: "Education Starter",
    description: "Perfect for schools and individual educators",
    price: 29,
    priceDZD: 3900,
    priceUSD: 29,
    yearlyDiscountPercent: 20,
    currency: "USD",
    interval: "month",
    category: "Education",
    features: ["Up to 100 participants", "10 active tests", "Basic analytics", "Email support"],
    popular: false,
    active: true,
  },
  {
    id: "2",
    name: "Professional Plan",
    description: "Best for recruitment and HR departments",
    price: 79,
    priceDZD: 10500,
    priceUSD: 79,
    yearlyDiscountPercent: 25,
    currency: "USD",
    interval: "month",
    category: "Professional",
    features: ["Up to 500 participants", "Unlimited tests", "Recruitment tests", "Advanced analytics", "Priority support"],
    popular: true,
    active: true,
  },
  {
    id: "3",
    name: "Education Pro",
    description: "For universities and training centers",
    price: 99,
    priceDZD: 13200,
    priceUSD: 99,
    yearlyDiscountPercent: 20,
    currency: "USD",
    interval: "month",
    category: "Education",
    features: ["Unlimited participants", "Unlimited tests", "Custom analytics", "Certificates", "Priority support"],
    popular: false,
    active: true,
  },
];

export default function BusinessPlans() {
  const [plans, setPlans] = useState<Plan[]>(mockPlans);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [parametersOpen, setParametersOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "Education" | "Professional">("all");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    priceDZD: "",
    priceUSD: "",
    currency: "USD",
    category: "Education" as "Education" | "Professional",
    interval: "month" as "month" | "year",
    features: "",
    popular: false,
    isTrial: false,
    trialDuration: "14",
    trialMaxQCM: "30",
    trialMaxTests: "1",
    trialMaxParticipants: "10",
    trialAnalyticsEnabled: false,
    trialRecruitmentEnabled: false,
    trialRestrictions: "",
    yearlyDiscountPercent: "",
    maxTests: "",
    maxParticipants: "",
    maxTeamMembers: "",
    annualDiscount: "",
    modules: {
      masterData: true,
      qcmBuilder: true,
      sessionManagement: true,
      analytics: true,
      recruitmentTests: false,
      participantManagement: true,
      certificates: false,
      financeAccess: false,
      supportAccess: false,
      customBranding: false,
    },
  });

  const filteredPlans = plans.filter(plan => 
    activeTab === "all" ? true : plan.category === activeTab
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Plans Management</h1>
          <p className="text-muted-foreground mt-2">
            Configure pricing plans that appear on the public website
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Plan</DialogTitle>
              <DialogDescription>
                Add a new subscription plan that will be visible on the pricing page
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 max-h-[600px] overflow-y-auto">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Plan Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Professional"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Plan Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: "Education" | "Professional") =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Education">🏫 Education</SelectItem>
                      <SelectItem value="Professional">💼 Professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Trial Plan Toggle */}
              <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                <div className="space-y-0.5">
                  <Label htmlFor="isTrial" className="text-base font-semibold">
                    Is Trial Plan
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Enable this for free trial plans (pricing will be disabled)
                  </p>
                </div>
                <Switch
                  id="isTrial"
                  checked={formData.isTrial}
                  onCheckedChange={(checked) => setFormData({ ...formData, isTrial: checked })}
                />
              </div>

              {/* Pricing Fields - Only for Paid Plans */}
              {!formData.isTrial && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="priceDZD">Monthly Price (DZD) *</Label>
                      <Input
                        id="priceDZD"
                        type="number"
                        value={formData.priceDZD}
                        onChange={(e) => setFormData({ ...formData, priceDZD: e.target.value })}
                        placeholder="3900"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priceUSD">Monthly Price (USD) *</Label>
                      <Input
                        id="priceUSD"
                        type="number"
                        value={formData.priceUSD}
                        onChange={(e) => setFormData({ ...formData, priceUSD: e.target.value })}
                        placeholder="29"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yearlyDiscountPercent">Yearly Discount (%) *</Label>
                    <Input
                      id="yearlyDiscountPercent"
                      type="number"
                      value={formData.yearlyDiscountPercent}
                      onChange={(e) => setFormData({ ...formData, yearlyDiscountPercent: e.target.value })}
                      placeholder="20"
                    />
                    <p className="text-xs text-muted-foreground">
                      Discount applied when billed yearly (e.g., 20 = 20% off)
                    </p>
                  </div>
                </>
              )}

              {/* Trial Parameters - Only for Trial Plans */}
              {formData.isTrial && (
                <div className="space-y-4 p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
                  <h4 className="font-semibold text-sm">Trial Parameters</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="trialDuration">Trial Duration (days) *</Label>
                      <Input
                        id="trialDuration"
                        type="number"
                        value={formData.trialDuration}
                        onChange={(e) => setFormData({ ...formData, trialDuration: e.target.value })}
                        placeholder="14"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="trialMaxQCM">Max QCM Items *</Label>
                      <Input
                        id="trialMaxQCM"
                        type="number"
                        value={formData.trialMaxQCM}
                        onChange={(e) => setFormData({ ...formData, trialMaxQCM: e.target.value })}
                        placeholder="30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="trialMaxTests">Max Tests *</Label>
                      <Input
                        id="trialMaxTests"
                        type="number"
                        value={formData.trialMaxTests}
                        onChange={(e) => setFormData({ ...formData, trialMaxTests: e.target.value })}
                        placeholder="1"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="trialMaxParticipants">Max Participants *</Label>
                      <Input
                        id="trialMaxParticipants"
                        type="number"
                        value={formData.trialMaxParticipants}
                        onChange={(e) => setFormData({ ...formData, trialMaxParticipants: e.target.value })}
                        placeholder="10"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="trialAnalyticsEnabled">Analytics Enabled</Label>
                    <Switch
                      id="trialAnalyticsEnabled"
                      checked={formData.trialAnalyticsEnabled}
                      onCheckedChange={(checked) => setFormData({ ...formData, trialAnalyticsEnabled: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="trialRecruitmentEnabled">Recruitment Tests Enabled</Label>
                    <Switch
                      id="trialRecruitmentEnabled"
                      checked={formData.trialRecruitmentEnabled}
                      onCheckedChange={(checked) => setFormData({ ...formData, trialRecruitmentEnabled: checked })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="trialRestrictions">Trial Restrictions (optional)</Label>
                    <Textarea
                      id="trialRestrictions"
                      value={formData.trialRestrictions}
                      onChange={(e) => setFormData({ ...formData, trialRestrictions: e.target.value })}
                      placeholder="Additional limitations or notes about the trial"
                      rows={2}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Short description of the plan"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="features">Features (one per line)</Label>
                <Textarea
                  id="features"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  placeholder="Up to 500 participants&#10;Unlimited tests&#10;Advanced analytics"
                  rows={4}
                />
              </div>

              {/* Plan Parameters Section */}
              <Collapsible open={parametersOpen} onOpenChange={setParametersOpen}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    Plan Parameters
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        parametersOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="maxTests">Max Tests</Label>
                      <Input
                        id="maxTests"
                        type="number"
                        value={formData.maxTests}
                        onChange={(e) =>
                          setFormData({ ...formData, maxTests: e.target.value })
                        }
                        placeholder="e.g. 50 (0 = unlimited)"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxParticipants">Max Participants</Label>
                      <Input
                        id="maxParticipants"
                        type="number"
                        value={formData.maxParticipants}
                        onChange={(e) =>
                          setFormData({ ...formData, maxParticipants: e.target.value })
                        }
                        placeholder="e.g. 500 (0 = unlimited)"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="maxTeamMembers">Max Team Members</Label>
                      <Input
                        id="maxTeamMembers"
                        type="number"
                        value={formData.maxTeamMembers}
                        onChange={(e) =>
                          setFormData({ ...formData, maxTeamMembers: e.target.value })
                        }
                        placeholder="e.g. 10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="annualDiscount">Annual Discount (%)</Label>
                      <Input
                        id="annualDiscount"
                        type="number"
                        value={formData.annualDiscount}
                        onChange={(e) =>
                          setFormData({ ...formData, annualDiscount: e.target.value })
                        }
                        placeholder="e.g. 20"
                      />
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Features/Modules Activation Section */}
              <Collapsible open={modulesOpen} onOpenChange={setModulesOpen}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    Features Activation
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        modulesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="masterData"
                      checked={formData.modules.masterData}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, masterData: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="masterData" className="cursor-pointer">
                      Master Data
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="qcmBuilder"
                      checked={formData.modules.qcmBuilder}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, qcmBuilder: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="qcmBuilder" className="cursor-pointer">
                      QCM / Test Builder
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sessionManagement"
                      checked={formData.modules.sessionManagement}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: {
                            ...formData.modules,
                            sessionManagement: checked as boolean,
                          },
                        })
                      }
                    />
                    <Label htmlFor="sessionManagement" className="cursor-pointer">
                      Session Management
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="analytics"
                      checked={formData.modules.analytics}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, analytics: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="analytics" className="cursor-pointer">
                      Analytics
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="participantManagement"
                      checked={formData.modules.participantManagement}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: {
                            ...formData.modules,
                            participantManagement: checked as boolean,
                          },
                        })
                      }
                    />
                    <Label htmlFor="participantManagement" className="cursor-pointer">
                      Participant Management
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="certificates"
                      checked={formData.modules.certificates}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, certificates: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="certificates" className="cursor-pointer">
                      Certificates
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="financeAccess"
                      checked={formData.modules.financeAccess}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, financeAccess: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="financeAccess" className="cursor-pointer">
                      Finance Access
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="supportAccess"
                      checked={formData.modules.supportAccess}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: { ...formData.modules, supportAccess: checked as boolean },
                        })
                      }
                    />
                    <Label htmlFor="supportAccess" className="cursor-pointer">
                      Support Access
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="customBranding"
                      checked={formData.modules.customBranding}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          modules: {
                            ...formData.modules,
                            customBranding: checked as boolean,
                          },
                        })
                      }
                    />
                    <Label htmlFor="customBranding" className="cursor-pointer">
                      Custom Branding
                    </Label>
                  </div>
                </CollapsibleContent>
              </Collapsible>

              <div className="flex items-center space-x-2">
                <Switch
                  id="popular"
                  checked={formData.popular}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, popular: checked })
                  }
                />
                <Label htmlFor="popular">Mark as popular</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Create Plan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Plans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plans.length}</div>
            <p className="text-xs text-muted-foreground">Active subscription plans</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Plans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plans.filter(p => p.active).length}</div>
            <p className="text-xs text-muted-foreground">Currently available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Price (USD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${Math.round(plans.reduce((acc, p) => acc + p.priceUSD, 0) / plans.length)}
            </div>
            <p className="text-xs text-muted-foreground">Per month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Popular Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plans.find(p => p.popular)?.name}</div>
            <p className="text-xs text-muted-foreground">Most recommended</p>
          </CardContent>
        </Card>
      </div>

      {/* Plans Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Plans</CardTitle>
              <CardDescription>Manage pricing plans that appear on your public website</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant={activeTab === "all" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("all")}>All</Button>
              <Button variant={activeTab === "Education" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("Education")}>🏫 Education</Button>
              <Button variant={activeTab === "Professional" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("Professional")}>💼 Professional</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Interval</TableHead>
                <TableHead>Features</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
          <TableBody>
            {filteredPlans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{plan.name}</span>
                      {plan.isTrial ? (
                        <Badge variant="default" className="text-xs bg-blue-500">
                          Trial
                        </Badge>
                      ) : (
                        <Badge variant="default" className="text-xs bg-teal-500">
                          Paid
                        </Badge>
                      )}
                      {plan.popular && (
                        <Badge variant="secondary" className="text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {plan.isTrial ? (
                      <span className="text-primary">Free</span>
                    ) : (
                      <>
                        ${plan.price}
                        <span className="text-muted-foreground font-normal">/{plan.interval}</span>
                      </>
                    )}
                  </TableCell>
                  <TableCell className="capitalize">{plan.interval}ly</TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {plan.features.length} features
                    </div>
                  </TableCell>
                  <TableCell>
                    {plan.active ? (
                      <Badge variant="default" className="gap-1">
                        <Check className="h-3 w-3" />
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1">
                        <X className="h-3 w-3" />
                        Inactive
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
