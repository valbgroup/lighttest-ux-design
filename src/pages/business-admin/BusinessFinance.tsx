import { useState } from "react";
import { DollarSign, TrendingUp, TrendingDown, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Transaction {
  id: string;
  date: string;
  type: "Income" | "Outcome";
  amount: number;
  channel: string;
  description: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "TRX-001",
    date: "2025-01-15",
    type: "Income",
    amount: 45000,
    channel: "Subscription - École El-Amel",
    description: "Annual subscription renewal",
  },
  {
    id: "TRX-002",
    date: "2025-01-14",
    type: "Income",
    amount: 120000,
    channel: "Subscription - Université d'Alger",
    description: "Business plan - 6 months",
  },
  {
    id: "TRX-003",
    date: "2025-01-13",
    type: "Outcome",
    amount: 15000,
    channel: "Infrastructure - AWS",
    description: "Cloud hosting fees - January",
  },
  {
    id: "TRX-004",
    date: "2025-01-12",
    type: "Outcome",
    amount: 8000,
    channel: "Marketing - Google Ads",
    description: "Campaign Q1 2025",
  },
  {
    id: "TRX-005",
    date: "2025-01-10",
    type: "Income",
    amount: 28000,
    channel: "Subscription - Lycée Ibn Khaldoun",
    description: "Pro plan upgrade",
  },
];

const chartData = [
  { month: "Aug", income: 145000, expense: 45000 },
  { month: "Sep", income: 168000, expense: 52000 },
  { month: "Oct", income: 189000, expense: 48000 },
  { month: "Nov", income: 210000, expense: 55000 },
  { month: "Dec", income: 245000, expense: 62000 },
  { month: "Jan", income: 278000, expense: 58000 },
];

export default function BusinessFinance() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    amount: "",
    date: "",
    beneficiary: "",
    description: "",
  });

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalOutcome = transactions
    .filter((t) => t.type === "Outcome")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalOutcome;

  const handleAddOutcome = () => {
    const newTransaction: Transaction = {
      id: `TRX-${Date.now().toString().slice(-3)}`,
      date: formData.date,
      type: "Outcome",
      amount: parseFloat(formData.amount),
      channel: formData.beneficiary,
      description: formData.description,
    };
    setTransactions([newTransaction, ...transactions]);
    toast.success("Outcome added successfully");
    setIsDialogOpen(false);
    setFormData({ amount: "", date: "", beneficiary: "", description: "" });
  };

  const handleExport = (format: string) => {
    toast.success(`Exporting to ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Finance Overview</h1>
          <p className="text-muted-foreground mt-1">
            Monitor cashflow, incomes, and expenses
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExport("csv")}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" onClick={() => handleExport("pdf")}>
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Outcome
          </Button>
        </div>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Incomes</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {totalIncome.toLocaleString()} DZD
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From subscriptions and services
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Outcomes</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {totalOutcome.toLocaleString()} DZD
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Operating costs and expenses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {balance.toLocaleString()} DZD
            </div>
            <p className="text-xs text-muted-foreground mt-1">Current period balance</p>
          </CardContent>
        </Card>
      </div>

      {/* Cashflow Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Cashflow</CardTitle>
          <CardDescription>Income vs Expense trend over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: number) => `${value.toLocaleString()} DZD`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                name="Income"
              />
              <Line
                type="monotone"
                dataKey="expense"
                stroke="hsl(var(--destructive))"
                strokeWidth={2}
                name="Expense"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest financial operations</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono font-medium">
                    {transaction.id}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {transaction.date}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        transaction.type === "Income" ? "default" : "destructive"
                      }
                    >
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={`text-right font-medium ${
                      transaction.type === "Income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.type === "Income" ? "+" : "-"}
                    {transaction.amount.toLocaleString()} DZD
                  </TableCell>
                  <TableCell>{transaction.channel}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {transaction.description}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Outcome Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Outcome</DialogTitle>
            <DialogDescription>Record a new expense or payment</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (DZD)</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="beneficiary">Beneficiary / Channel</Label>
              <Input
                id="beneficiary"
                value={formData.beneficiary}
                onChange={(e) =>
                  setFormData({ ...formData, beneficiary: e.target.value })
                }
                placeholder="e.g., AWS, Google Ads, Office supplies"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Brief description of the expense"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddOutcome}>Add Outcome</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
