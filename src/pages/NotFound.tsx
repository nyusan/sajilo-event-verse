
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { HomeIcon, ArrowLeft, SearchIcon, HelpCircle } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md shadow-lg border-none">
        <CardContent className="pt-6">
          <div className="text-center mb-6">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <div className="absolute inset-0 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-6xl font-bold text-red-500">404</span>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h1>
            <p className="text-gray-600 mb-6">
              We couldn't find the page you're looking for. The link might be incorrect, 
              or the page may have been moved or deleted.
            </p>
            
            <Alert variant="destructive" className="mb-6 text-left">
              <AlertTitle className="font-medium">Error Details</AlertTitle>
              <AlertDescription>
                The path <span className="font-mono bg-gray-100 px-1 rounded">{location.pathname}</span> does not exist.
              </AlertDescription>
            </Alert>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 border border-dashed border-gray-300 rounded-md bg-gray-50">
              <h3 className="font-medium flex items-center text-gray-800 mb-2">
                <HelpCircle className="h-4 w-4 mr-2" />
                What happened?
              </h3>
              <p className="text-sm text-gray-600">
                This error occurs when you try to access a URL that doesn't exist on our website. 
                This could be due to a mistyped URL, a broken link, or content that has been moved.
              </p>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col sm:flex-row gap-3 pt-2 pb-6">
          <Button 
            variant="default"
            size="lg"
            className="w-full sm:w-auto"
            asChild
          >
            <Link to="/">
              <HomeIcon className="mr-2 h-4 w-4" />
              Return to Home
            </Link>
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </CardFooter>
      </Card>
      
      <div className="mt-6 text-center max-w-md">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          <SearchIcon className="inline h-4 w-4 mr-1" />
          Looking for something specific?
        </h3>
        <p className="text-xs text-gray-500">
          Try navigating through our menu options above or visit our
          homepage to find what you're looking for.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
