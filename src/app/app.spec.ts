import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, TEST_CI');
  });

  it('should sometimes return true and sometimes false', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    const value = Math.floor(Math.random() * 101);
    console.log("value",value)
    // const result = app.testCIRandom();
    expect(value>50).toBe(true);
  });


});
 