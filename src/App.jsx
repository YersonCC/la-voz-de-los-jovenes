import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";

export default function App({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="grow">{children}</main>
      <Footer />
    </div>
  );
}