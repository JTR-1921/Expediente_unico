import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Button, Field, Icon, Info, PageTitle, Success } from "../../components/ui";

export default function Rectification() {
  const { navigate, notify } = useApp();
  const [institution, setInstitution] = useState("PUCMM");
  const [field, setField] = useState("Nombre completo en documento");
  const [detail, setDetail] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="narrow-page">
        <Success
          title="Solicitud de rectificación enviada"
          description="La institución revisará tu reporte y actualizará el registro si corresponde."
        >
          <Button onClick={() => navigate("home")}>Volver al inicio</Button>
        </Success>
      </div>
    );
  }

  return (
    <>
      <PageTitle
        title="Solicitar rectificación"
        description="Si encuentras un error en tus datos académicos, repórtalo a la institución emisora."
        back={() => navigate("profile")}
      />
      <div className="narrow-page">
        <form
          className="card wizard-card"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            notify("Solicitud de rectificación enviada.");
          }}
        >
          <Field label="Institución emisora">
            <select value={institution} onChange={(e) => setInstitution(e.target.value)}>
              <option value="PUCMM">PUCMM</option>
              <option value="UASD">UASD</option>
              <option value="INFOTEP">INFOTEP</option>
              <option value="MINERD">MINERD</option>
            </select>
          </Field>
          <Field label="Dato a corregir">
            <select value={field} onChange={(e) => setField(e.target.value)}>
              <option value="Nombre completo en documento">Nombre completo en documento</option>
              <option value="Número de cédula o matrícula">Número de cédula o matrícula</option>
              <option value="Calificación o créditos">Calificación o créditos</option>
              <option value="Fecha de emisión">Fecha de emisión</option>
            </select>
          </Field>
          <Field label="Describe la corrección necesaria">
            <textarea
              required
              rows={4}
              placeholder="Explica qué dato aparece incorrecto y cómo debe figurar..."
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
            />
          </Field>
          <Info icon="shield">
            Solo la institución que emitió el documento original puede modificar sus datos.
          </Info>
          <Button type="submit" className="full-width">
            Enviar solicitud de revisión
            <Icon name="arrow" size={17} />
          </Button>
        </form>
      </div>
    </>
  );
}