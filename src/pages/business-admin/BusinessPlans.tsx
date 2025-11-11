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
  currency: string;
  interval: "month" | "year";
  features: string[];
  popular: boolean;
  active: boolean;
  maxTests?: number;
  maxParticipants?: number;
  maxTeamMembers?: number;
  annualDiscount?: number;
  modules?: {
    masterData: boolean;
    qcmBuilder: boolean;
    sessionManagement: boolean;
    analytics: boolean;
    participantManagement: boolean;
    certificates: boolean;
    financeAccess: boolean;
    supportAccess: boolean;
    customBranding: boolean;
  };
}

const mockPlans: Plan[] = [
  {
    id: "1",
    name: "Starter",
    description: "Perfect for small teams and individual educators",
    price: 29,
    currency: "USD",
    interval: "month",
    features: ["Up to 100 participants", "10 active tests", "Basic analytics", "Email support"],
    popular: false,
    active: true,
  },
  {
    id: "2",
    name: "Professional",
    description: "Best for growing organizations and training centers",
    price: 79,
    currency: "USD",
    interval: "month",
    features: ["Up to 500 participants", "Unlimited tests", "Advanced analytics", "Priority support", "Custom branding"],
    popular: true,
    active: true,
  },
  {
    id: "3",
    name: "Enterprise",
    description: "For large organizations with advanced needs",
    price: 199,
    currency: "USD",
    interval: "month",
    features: ["Unlimited participants", "Unlimited tests", "Custom analytics", "24/7 support", "White-label", "API access", "Dedicated account manager"],
    popular: false,
    active: true,
  },
];

export default function BusinessPlans() {
  const [plans, setPlans] = useState<Plan[]>(mockPlans);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [parametersOpen, setParametersOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    currency: "USD",
    interval: "month" as "month" | "year",
    features: "",
    popular: false,
    maxTests: "",
    maxParticipants: "",
    maxTeamMembers: "",
    annualDiscount: "",
    modules: {
      masterData: true,
      qcmBuilder: true,
      sessionManagement: true,
      analytics: true,
      participantManagement: true,
      certificates: false,
      financeAccess: false,
      supportAccess: false,
      customBranding: false,
    },
  });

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
                  <Label htmlFor="price">Monthly Price</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="79"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value) => setFormData({ ...formData, currency: value })}
                  >
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="DZD">DZD - Algerian Dinar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interval">Billing Interval</Label>
                  <Select
                    value={formData.interval}
                    onValueChange={(value: "month" | "year") =>
                      setFormData({ ...formData, interval: value })
                    }
                  >
                    <SelectTrigger id="interval">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="month">Monthly</SelectItem>
                      <SelectItem value="year">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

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
            <CardTitle className="text-sm font-medium">Avg Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${Math.round(plans.reduce((acc, p) => acc + p.price, 0) / plans.length)}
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
          <CardTitle>All Plans</CardTitle>
          <CardDescription>
            Manage pricing plans that appear on your public website
          </CardDescription>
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
              {plans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{plan.name}</span>
                      {plan.popular && (
                        <Badge variant="secondary" className="text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </TableCell>
                  <TableCell className="font-semibold">
                    ${plan.price}
                    <span className="text-muted-foreground font-normal">/{plan.interval}</span>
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
