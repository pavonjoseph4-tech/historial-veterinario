import { startAppointmentView } from '../../appointments/appointment.view.ts';
import { startConsultationView } from '../../consultations/consultation.view.ts';
import { startDiagnosisView } from '../../diagnoses/diagnosis.view.ts';
import { startOwnerView } from '../../owners/owner.view.ts';
import { startPetView } from '../../pets/pet.view.ts';
import { startTreatmentView } from '../../treatments/treatment.view.ts';
import { startVaccinationView } from '../../vaccinations/vaccination.view.ts';
import { actionHistory } from '../../shared/history.ts';

startOwnerView();
startPetView();
startConsultationView();
startDiagnosisView();
startTreatmentView();
startVaccinationView();
startAppointmentView();



document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement | null;
  if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

  const key = event.key.toLowerCase();
  const status = document.getElementById('status-message');

  if ((event.ctrlKey || event.metaKey) && key === 'z' && !event.shiftKey) {
    event.preventDefault();
    void actionHistory.undo().then((description) => {
      if (status) {
        status.textContent = description ? `Deshecho: ${description}` : 'No hay acciones para deshacer.';
      }
    });
  } else if ((event.ctrlKey || event.metaKey) && key === 'y') {
    event.preventDefault();
    void actionHistory.redo().then((description) => {
      if (status) {
        status.textContent = description ? `Rehecho: ${description}` : 'No hay acciones para rehacer.';
      }
    });
  }
});