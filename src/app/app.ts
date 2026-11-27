
import { Component, OnInit, OnDestroy } from '@angular/core';

type Luz = 'ROJO' | 'AMARILLO' | 'VERDE';
type TipoEvento = 'vehiculo' | 'semaforo' | 'sistema';

interface Evento {
  hora: string;
  mensaje: string;
  tipo: TipoEvento;
}

type Fase =
  | 'VERDE_A'
  | 'AMARILLO_A'
  | 'SEGURIDAD_B'
  | 'VERDE_B'
  | 'AMARILLO_B'
  | 'SEGURIDAD_A';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  cochesA = 3;
  cochesB = 2;

  luzA: Luz = 'VERDE';
  luzB: Luz = 'ROJO';

  simulacionActiva = true;

  totalDetectados = 5;
  totalCambios = 0;

  fase: Fase = 'VERDE_A';
  segundosRestantes = 10;

  eventos: Evento[] = [];

  private temporizador?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.registrarEvento('Sistema SmartTraffic AI iniciado.', 'sistema');
    this.registrarEvento('Semáforo A en verde.', 'semaforo');

    this.iniciarSimulacion();
  }

  ngOnDestroy(): void {
    this.detenerSimulacion();
  }

  obtenerHora(): string {
    return new Date().toLocaleTimeString('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  registrarEvento(mensaje: string, tipo: TipoEvento): void {
    this.eventos.unshift({
      hora: this.obtenerHora(),
      mensaje,
      tipo
    });

    this.eventos = this.eventos.slice(0, 15);
  }

  obtenerDuracionVerde(vehiculos: number): number {
    if (vehiculos === 0) return 5;
    if (vehiculos === 1) return 6;
    if (vehiculos === 2) return 8;
    if (vehiculos === 3) return 10;
    return 12;
  }

  iniciarSimulacion(): void {
    this.detenerSimulacion();
    this.simulacionActiva = true;

    this.temporizador = setInterval(() => {
      this.segundosRestantes--;

      if (this.segundosRestantes <= 0) {
        this.avanzarFase();
      }
    }, 1000);

    this.registrarEvento('Simulación automática activada.', 'sistema');
  }

  detenerSimulacion(): void {
    if (this.temporizador) {
      clearInterval(this.temporizador);
      this.temporizador = undefined;
    }
  }

  alternarSimulacion(): void {
    if (this.simulacionActiva) {
      this.detenerSimulacion();
      this.simulacionActiva = false;
      this.registrarEvento('Simulación pausada.', 'sistema');
    } else {
      this.iniciarSimulacion();
    }
  }

  actualizarConteos(): void {
    this.cochesA = Math.floor(Math.random() * 6);
    this.cochesB = Math.floor(Math.random() * 6);

    this.totalDetectados += this.cochesA + this.cochesB;

    this.registrarEvento(
      `Calle A: ${this.cochesA} vehículos detectados.`,
      'vehiculo'
    );

    this.registrarEvento(
      `Calle B: ${this.cochesB} vehículos detectados.`,
      'vehiculo'
    );
  }

  avanzarFase(): void {
    switch (this.fase) {

      case 'VERDE_A':
        this.fase = 'AMARILLO_A';
        this.segundosRestantes = 2;
        this.luzA = 'AMARILLO';
        this.luzB = 'ROJO';
        this.registrarEvento('Semáforo A cambia a amarillo.', 'semaforo');
        break;

      case 'AMARILLO_A':
        this.fase = 'SEGURIDAD_B';
        this.segundosRestantes = 1;
        this.luzA = 'ROJO';
        this.luzB = 'ROJO';
        this.registrarEvento('Ambos semáforos en rojo: seguridad.', 'semaforo');
        break;

      case 'SEGURIDAD_B':
        this.actualizarConteos();
        this.fase = 'VERDE_B';
        this.segundosRestantes = this.obtenerDuracionVerde(this.cochesB);
        this.luzA = 'ROJO';
        this.luzB = 'VERDE';
        this.totalCambios++;
        this.registrarEvento('Semáforo B cambia a verde.', 'semaforo');
        break;

      case 'VERDE_B':
        this.fase = 'AMARILLO_B';
        this.segundosRestantes = 2;
        this.luzA = 'ROJO';
        this.luzB = 'AMARILLO';
        this.registrarEvento('Semáforo B cambia a amarillo.', 'semaforo');
        break;

      case 'AMARILLO_B':
        this.fase = 'SEGURIDAD_A';
        this.segundosRestantes = 1;
        this.luzA = 'ROJO';
        this.luzB = 'ROJO';
        this.registrarEvento('Ambos semáforos en rojo: seguridad.', 'semaforo');
        break;

      case 'SEGURIDAD_A':
        this.actualizarConteos();
        this.fase = 'VERDE_A';
        this.segundosRestantes = this.obtenerDuracionVerde(this.cochesA);
        this.luzA = 'VERDE';
        this.luzB = 'ROJO';
        this.totalCambios++;
        this.registrarEvento('Semáforo A cambia a verde.', 'semaforo');
        break;
    }
  }

  limpiarHistorial(): void {
    this.eventos = [];
    this.registrarEvento('Historial limpiado.', 'sistema');
  }
}

