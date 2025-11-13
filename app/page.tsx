import Header from "@/components/header"

import LoginMethodSelector from "@/components/login-method-selector"
import ContentCards from "@/components/content-cards"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 w-full">
       
        <LoginMethodSelector />
        <ContentCards />
      </main>
      <Footer />
    </div>
  )
}
