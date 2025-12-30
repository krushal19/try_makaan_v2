import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="home-container">
      <div class="hero-section">
        <div class="container">
          <div class="hero-content">
            <h1>Find Your Dream Home</h1>
            <p>Discover the perfect property with Makaan - India's leading real estate platform</p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" routerLink="/auth/login">
                Get Started
              </button>
              <button class="btn btn-outline-light btn-lg">
                Browse Properties
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="features-section">
        <div class="container">
          <h2>Why Choose Makaan?</h2>
          <div class="features-grid">
            <div class="feature-card">
              <i class="fas fa-home"></i>
              <h3>Wide Selection</h3>
              <p>Thousands of properties across India</p>
            </div>
            <div class="feature-card">
              <i class="fas fa-shield-alt"></i>
              <h3>Verified Listings</h3>
              <p>All properties are verified and authentic</p>
            </div>
            <div class="feature-card">
              <i class="fas fa-headset"></i>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer assistance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}