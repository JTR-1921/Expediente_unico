import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import { Button, Field, Icon, Info, PageTitle, Success } from "../../components/ui";

const INSTITUCIONES_DEFAULT = ["PUCMM", "UASD", "UNAD", "INFOTEP", "MINERD"];

export default function Rectification() {
  const { instituciones = [], navigate, notify } = useApp();

  const listaInstituciones = useMemo(() => {
    const combinadas = [...INSTITUCIONES_DEFAULT];
    const vistas = new Set(combinadas.map((i) => i.trim().toLowerCase()));

    (instituciones || []).forEach((inst) => {
      const nombre = (inst || "").trim();
      const clave = nombre.toLowerCase();
      if (nombre && !vistas.has(clave)) {
        vistas.add(clave);
        combinadas.push(nombre);
      }
    });

    return combinadas;
  }, [instituciones]);

  const [institution, setInstitution] = useState(listaInstituciones[0] || "PUCMM");
  const [field, setField] = useState("Nombre completo en documento");
  const [detail, setDetail] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!institution && listaInstituciones.length > 0) {
      setInstitution(listaInstituciones[0]);
    }
  }, [institution, listaInstituciones]);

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
              {listaInstituciones.map((inst) => (
                <option key={inst} value={inst}>
                  {inst}
                </option>
              ))}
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