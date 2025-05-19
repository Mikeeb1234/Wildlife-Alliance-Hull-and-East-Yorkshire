import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Donate from "@/pages/Donate";
import DonationSuccess from "@/pages/DonationSuccess";
import Volunteer from "@/pages/Volunteer";
import Shop from "@/pages/Shop";
import Supplies from "@/pages/Supplies";
import Events from "@/pages/Events";
import Corporate from "@/pages/Corporate";
import Legacy from "@/pages/Legacy";
import Fundraise from "@/pages/Fundraise";
import { useEffect, useState } from "react";
import BackToTop from "./components/shared/BackToTop";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/donate" component={Donate} />
      <Route path="/donation-success" component={DonationSuccess} />
      <Route path="/volunteer" component={Volunteer} />
      <Route path="/shop" component={Shop} />
      <Route path="/supplies" component={Supplies} />
      <Route path="/events" component={Events} />
      <Route path="/corporate" component={Corporate} />
      <Route path="/legacy" component={Legacy} />
      <Route path="/fundraise" component={Fundraise} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <BackToTop visible={scrollPosition > 300} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
