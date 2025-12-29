import { Component, inject } from '@angular/core';
import { LucideAngularModule, StickyNote, Wifi, WifiOff } from 'lucide-angular';
import { ConnectionService } from '../../services/connection/connection.service';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly stickyNote = StickyNote;
  readonly online = Wifi;
  readonly offline = WifiOff;

  connectionService = inject(ConnectionService);
}
