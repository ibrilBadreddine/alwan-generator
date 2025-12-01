import "./styles.css";
import Colors from "@/view/_components/colors";
import Controller from "@/view/_components/controller";
import Preview from "@/view/_components/preview";

export default function Core() {
  return (
    <main className="core">
      <Controller />
      <Colors />
      <Preview />
    </main>
  );
}
