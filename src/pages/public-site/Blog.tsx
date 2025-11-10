import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "10 Best Practices for Online Assessment",
      excerpt: "Learn how to create effective online tests that accurately measure participant knowledge while maintaining engagement.",
      category: "Best Practices",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Preventing Fraud in Online Testing",
      excerpt: "Comprehensive guide to anti-fraud measures and how to ensure test integrity in remote assessment environments.",
      category: "Security",
      date: "2024-01-10",
      readTime: "7 min read",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "The Future of EdTech Assessment",
      excerpt: "Explore emerging trends in educational technology and how AI is reshaping online testing platforms.",
      category: "Industry Insights",
      date: "2024-01-05",
      readTime: "6 min read",
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Maximizing Participant Engagement",
      excerpt: "Tips and strategies to create test experiences that keep participants motivated and focused.",
      category: "Best Practices",
      date: "2023-12-28",
      readTime: "4 min read",
      image: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Resources</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights, best practices, and updates from the LightTest team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {posts.map((post) => (
              <Card key={post.id} className="hover-scale flex flex-col">
                <div className="aspect-video bg-muted rounded-t-lg" />
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge>{post.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                  <CardDescription className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="w-full" asChild>
                    <Link to={`/blog/${post.id}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
