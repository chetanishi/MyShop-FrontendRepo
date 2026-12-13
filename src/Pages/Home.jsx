import HomeElectronics from "./Home/HomeElectronics";
import HomeFashions from "./Home/HomeFashions";
import HomeProducts from "./Home/HomeProducts";

function Home() {
  return (
      <>
         {/* Products Section */}
            <HomeProducts />

            <HomeElectronics />
            <HomeFashions />
      </>

  );
}

export default Home;