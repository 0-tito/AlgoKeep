import { createBrowserRouter } from "react-router";
import LandingPage from "../components/LandingPage/LandingPage";
let router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
    // children: [
    //   {
    //     path: "shows/:showId",
    //     Component: Show,
    //     loader: ({ request, params }) =>
    //       fetch(`/api/show/${params.showId}.json`, {
    //         signal: request.signal,
    //       }),
    //   },
    // ],
  },
]);

export default router