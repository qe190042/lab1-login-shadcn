import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            Get more opportunities
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Google Button */}
          <Button variant="outline" className="w-full">
            + Sign up with Google
          </Button>

          <div className="text-center text-sm text-gray-500">
            Or sign up with email
          </div>

          {/* Form */}
          <div className="space-y-3">
            <Input placeholder="Full name" />
            <Input type="email" placeholder="Email Address" />
            <Input type="password" placeholder="Password" />
          </div>

          <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
            Continue
          </Button>

          <div className="text-center text-sm">
            Already have an account?{" "}
            <span className="text-indigo-600 cursor-pointer">
              Login
            </span>
          </div>

          <p className="text-xs text-center text-gray-400">
            By clicking Continue, you agree to our{" "}
            <span className="underline">Terms of Service</span> and{" "}
            <span className="underline">Privacy Policy</span>.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
