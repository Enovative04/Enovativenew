import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6">
            <h1 className="font-display text-8xl font-bold text-muted-foreground/20 mb-4">404</h1>
            <h2 className="text-3xl font-display font-bold mb-6">Page Not Found</h2>
            <p className="text-muted-foreground mb-8">The page you are looking for doesn't exist or has been moved.</p>
            <Link href="/">
                <Button size="lg">Return Home</Button>
            </Link>
        </div>
    );
}
