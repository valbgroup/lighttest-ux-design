import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Eye, TrendingUp } from "lucide-react";

const mockResults = [
  {
    id: 1,
    testName: "Productivity Challenge",
    date: "2025-11-05",
    score: 92,
    passed: true,
    timeSpent: "45 min",
  },
  {
    id: 2,
    testName: "Leadership Assessment",
    date: "2025-11-01",
    score: 78,
    passed: true,
    timeSpent: "60 min",
  },
  {
    id: 3,
    testName: "Project Management",
    date: "2025-10-28",
    score: 85,
    passed: true,
    timeSpent: "50 min",
  },
  {
    id: 4,
    testName: "Technical Skills",
    date: "2025-10-22",
    score: 68,
    passed: false,
    timeSpent: "55 min",
  },
  {
    id: 5,
    testName: "Communication Skills",
    date: "2025-10-15",
    score: 95,
    passed: true,
    timeSpent: "40 min",
  },
];

const trendData = [
  { date: "Oct 15", score: 95 },
  { date: "Oct 22", score: 68 },
  { date: "Oct 28", score: 85 },
  { date: "Nov 01", score: 78 },
  { date: "Nov 05", score: 92 },
];

export default function ParticipantResults() {
  const averageScore = mockResults.reduce((acc, r) => acc + r.score, 0) / mockResults.length;
  const passedCount = mockResults.filter((r) => r.passed).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">My Results</h1>
        <p className="text-muted-foreground mt-2">Review your test performance and progress</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageScore.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-500" />
              +5.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {passedCount}/{mockResults.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((passedCount / mockResults.length) * 100).toFixed(0)}% success rate
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Tests Taken</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockResults.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Score Trend</CardTitle>
          <CardDescription>Your performance over the last 5 tests</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Results</CardTitle>
          <CardDescription>Detailed view of all completed tests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Time Spent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockResults.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell className="font-medium">{result.testName}</TableCell>
                    <TableCell>{result.date}</TableCell>
                    <TableCell>
                      <span
                        className={`font-semibold ${
                          result.score >= 70 ? "text-green-600" : "text-destructive"
                        }`}
                      >
                        {result.score}%
                      </span>
                    </TableCell>
                    <TableCell>{result.timeSpent}</TableCell>
                    <TableCell>
                      {result.passed ? (
                        <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20">
                          Passed
                        </Badge>
                      ) : (
                        <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/20">
                          Failed
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
