import { Switch, Route } from "wouter";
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

function Router() {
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
    return (
        <ThemeProvider defaultTheme="light">
            <div className="min-h-screen flex flex-col">
                <Navigation />
                <main className="flex-1">
                    <Router />
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
}

export default App;
