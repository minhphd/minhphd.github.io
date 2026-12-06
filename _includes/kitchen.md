{% comment %}
  The photos and their captions live in _data/kitchen.yml, in display order.
  To add one: drop the photo in assets/img/kitchen/ and add an entry there.
  `featured: true` puts a photo on the home page card.
{% endcomment %}
<header class="k-letter">
  <div class="k-letter-photos">
    <figure class="photo k-letter-photo">
      <img src="{{ '/assets/img/kitchen/me-in-the-kitchen.jpg' | relative_url }}" alt="Minh in an apron, holding a plate of salmon" fetchpriority="high">
      <span class="note" aria-hidden="true">the chef, allegedly</span>
    </figure>
    <figure class="photo k-letter-photo is-second">
      <img src="{{ '/assets/img/kitchen/pork-belly-night.jpg' | relative_url }}" alt="Minh in his kitchen, arms crossed, behind two plates of pork belly and a bottle of red" width="1200" height="896">
      <span class="note" aria-hidden="true">pork belly night</span>
    </figure>
  </div>
  <div class="k-letter-text">
    <h1>In my kitchen</h1>
    <p class="k-tagline">Where I go when the GPUs are busy.</p>
    <p>Hi! Cooking is how I switch off after a long day of research. I cook the way I run experiments: lots of small tries, careful notes, and the occasional disaster that still gets eaten.</p>
    <p>Here are a few things I've made lately.</p>
    <p class="k-sign">&mdash; Minh</p>
  </div>
</header>

{% assign photos = site.data.kitchen %}
<section class="section k-section" id="dishes">
  <h2 class="k-head">What I've been making<span class="aside">{{ photos | size }} so far</span></h2>
  <div class="collage">
    {% for d in photos %}
    <a class="dish" href="{{ d.image | relative_url }}" data-title="{{ d.title | escape }}" data-note="{{ d.note | escape }}" style="--i: {{ forloop.index0 }}">
      <span class="dish-photo"><img src="{{ d.image | relative_url }}" alt="{{ d.title | escape }}" width="{{ d.width }}" height="{{ d.height }}" loading="lazy"></span>
      <span class="dish-title">{{ d.title }}</span>
    </a>
    {% endfor %}
  </div>
</section>

<dialog class="k-lightbox" aria-label="Photo">
  <button class="k-lb-btn k-lb-close" type="button" aria-label="Close">&times;</button>
  <figure>
    <img src="" alt="">
    <figcaption><span class="k-lb-title"></span><span class="k-lb-note"></span></figcaption>
  </figure>
  <button class="k-lb-btn k-lb-prev" type="button" aria-label="Previous photo">&larr;</button>
  <button class="k-lb-btn k-lb-next" type="button" aria-label="Next photo">&rarr;</button>
</dialog>

<script src="{{ '/assets/js/kitchen.js' | relative_url }}" defer></script>
