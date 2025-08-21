import UseSwitchComponent from "../components/useSwitchComponent";
import UseDateComponent from "../components/UseDateComponent";
import UseComponentPointer from "../components/UseCustomPointer";
import UseKeyPressComponent from "../components/UseKeyPressComponent";

export default function HomePage() {
  return (
    <>
      <div className="container py-5">
        <div className="row">
          <div className="col text-center">
            <h1>Eserizi su Hook Persolanizzati</h1>
          </div>
        </div>
      </div>

      {/* USESWITCH */}
      <div className="container py-5">
        <div className="row">
          <div className="col text-center">
            <UseSwitchComponent />
          </div>
        </div>
      </div>

      {/* USEDATE */}
      <div className="container py-5">
        <div className="row">
          <div className="col text-center">
            <UseDateComponent />
          </div>
        </div>
      </div>

      {/* USEPOINTER */}
      <div className="container py-5">
        <div className="row">
          <div className="col text-center">
            <UseComponentPointer />
          </div>
        </div>
      </div>

      {/* USEKEYPRESS */}
      <div className="container py-5">
        <div className="row">
          <div className="col text-center">
            <UseKeyPressComponent />
          </div>
        </div>
      </div>
    </>
  );
}
