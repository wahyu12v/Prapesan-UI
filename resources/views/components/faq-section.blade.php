@props(['title', 'items'])
<div {{ $attributes->class('container faq-section') }}>
    <div class="faq-section__side">
        <h2 class="h1">{{ $title }}</h2>
        <div class="help-card">
            <span class="icon-box icon-box--dark"><x-icon name="chat" /></span>
            <div class="stack gap-2">
                <h3 class="h3">Belum ketemu jawabannya?</h3>
                <p class="muted">Baca panduan langkah demi langkah, atau tanya langsung ke tim kami.</p>
            </div>
            <div class="help-card__actions">
                <a class="btn btn--primary" href="{{ route('bantuan') }}"><span>Buka pusat bantuan</span></a>
                <a class="btn btn--secondary" href="#" data-act="wa"><span>Tanya lewat WhatsApp</span></a>
            </div>
        </div>
    </div>
    <div class="faq">
        @foreach ($items as $question => $answer)
            <details name="faq" @if ($loop->first) open @endif>
                <summary>{{ $question }}<x-icon name="plus" /></summary>
                <p>{{ $answer }}</p>
            </details>
        @endforeach
    </div>
</div>
