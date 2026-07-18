import { Component } from '@angular/core';

import { Header } from '../../components/header/header';
import { PersonalInformation } from '../../components/personal-information/personal-information';
import { EmergencyContact } from '../../components/emergency-contact/emergency-contact';
import { BankInformation } from '../../components/bank-information/bank-information';
import { FamilyInformation } from '../../components/family-information/family-information';
import { Education } from '../../components/education/education';
import { Experience } from '../../components/experience/experience';
@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    Header,
    PersonalInformation,
    EmergencyContact,
    BankInformation,
    FamilyInformation,
    Education,
    Experience,
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {

}
