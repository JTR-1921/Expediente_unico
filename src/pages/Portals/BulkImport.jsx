import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Button, Icon, Info, PageTitle } from "../../components/ui";

export default function BulkImport() {
  const { notify } = useApp();
  const [fileName, setFileName] = useState("");

  return (
    <>
      <PageTitle
        title="Importación masiva"
        description="Carga lotes de calificaciones o credenciales mediante archivo CSV."
      />
      <div className="card" style={{ padding: "24px" }}>
        <label className="upload-zone">
          <Icon name="upload" size={28} />
          <strong>{fileName || "Selecciona un archivo CSV institucional"}</strong>
          <span>Formato soportado: nombre, correo, programa, calificacion</span>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
          />
        </label>
        <div style={{ marginTop: "16px", display: "flex", gap: "12px" }}>
          <Button
            icon="upload"
            disabled={!fileName}
            onClick={() => notify(`Archivo "${fileName}" procesado correctamente.`)}
          >
            Procesar lote
          </Button>
        </div>
        <div style={{ marginTop: "16px" }}>
          <Info icon="shield">
            Cada registro importado se vincula automáticamente con la cédula del estudiante.
          </Info>
        </div>
      </div>
    </>
  );
}