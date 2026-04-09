import moneyImg from "./assets/money.png";

export default function Header() {
  return (
    <header className="text-center mx-auto my-12">
      <img
        className="object-contain bg-transparentw-32 h-24 mx-auto"
        src={moneyImg}
        alt="money"
      />

      <h1 className="text-4xl">Investment Calculator</h1>
    </header>
  );
}
