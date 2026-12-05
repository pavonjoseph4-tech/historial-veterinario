import { startAppointmentView } from '../../appointments/appointment.view.ts';
import { startConsultationView } from '../../consultations/consultation.view.ts';
import { startDiagnosisView } from '../../diagnoses/diagnosis.view.ts';
import { startOwnerView } from '../../owners/owner.view.ts';
import { startPetView } from '../../pets/pet.view.ts';
import { startTreatmentView } from '../../treatments/treatment.view.ts';
import { startVaccinationView } from '../../vaccinations/vaccination.view.ts';

startOwnerView();
startPetView();
startConsultationView();
startDiagnosisView();
startTreatmentView();
startVaccinationView();
startAppointmentView();