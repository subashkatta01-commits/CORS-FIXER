import { navigate } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"
import { authQuery } from "@/lib/AuthContext"

export function AuthGate({ children }) {
  const queryClient = useQueryClient()

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().on("updated", (query) => {
      if (query.queryHash === JSON.stringify(authQuery.queryKey)) {
        const data = query.state.data
        if (data && data.error?.type === "user_not_registered") {
          navigate({ to: "/register" })
        }
      }
    })
    return () => unsubscribe()
  }, [queryClient])

  return <>{children}</>
}

export default AuthGate
