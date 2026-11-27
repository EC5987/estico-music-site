import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 text-foreground">
      <div className="text-center">
        <h1 className="mb-4 font-raleway text-4xl font-light">404</h1>
        <p className="mb-6 text-muted-foreground">This page doesn't exist.</p>
        <a href="/" className="btn-boutique inline-block px-5">
          Back to ESTICO Music
        </a>
      </div>
    </div>
  );
};

export default NotFound;
