import { Router as WouterRouter, Switch, Route } from "wouter";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Insights from "@/pages/Insights";
import Work from "@/pages/Work";
import WorkDetail from "@/pages/WorkDetail";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/lib/ThemeProvider";

function AppRoutes() {
    return (
        <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/work" component={Work} />
            <Route path="/work/:slug" component={WorkDetail} />
            <Route path="/insights" component={Insights} />
            <Route path="/insights/:slug" component={Insights} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
        </Switch>
    );
}

function App() {
    // Determine base path for routing based on environment
    // When running locally this is "/"
    // When on GitHub Pages this becomes "/Enovativenew/"
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");

    return (
        <ThemeProvider defaultTheme="light">
            <WouterRouter base={base}>
                <div className="min-h-screen flex flex-col">
                    <Navigation />
                    <main className="flex-1">
                        <AppRoutes />
                    </main>
                    <Footer />
                </div>
            </WouterRouter>
        </ThemeProvider>
    );
}

export default App;
