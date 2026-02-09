import { Header } from "../Components/Header";
import "./PageNotFound.css";
export function PageNotFound() {
  return (
    <>
      <title>404 Page Not found</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
      <Header />
      <div className="NotFoundMessage">Page Not Found</div>
    </>
  );
}
