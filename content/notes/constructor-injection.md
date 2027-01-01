---
title: Plain constructor injection
---

A class receives its collaborators as constructor parameters instead of creating them itself.

## Without injection

```typescript
class SmtpEmailSender {
    send(to: string, body: string): void {
        console.log(`SMTP -> ${to}: ${body}`);
    }
}

class WelcomeService {
    private readonly emailSender = new SmtpEmailSender(); // hard-wired

    welcome(email: string): void {
        this.emailSender.send(email, 'Welcome!');
    }
}

new WelcomeService().welcome('a@b.nl');
```

Problems:

- `WelcomeService` is tied to `SmtpEmailSender`, so swapping the sender means editing `WelcomeService`.
- A test cannot swap in a fake, so it would send a real email.

## With constructor injection

```typescript
interface EmailSender {
    send(to: string, body: string): void;
}

class SmtpEmailSender implements EmailSender {
    send(to: string, body: string): void {
        console.log(`SMTP -> ${to}: ${body}`);
    }
}

class WelcomeService {
    constructor(private readonly emailSender: EmailSender) {}

    welcome(email: string): void {
        this.emailSender.send(email, 'Welcome!');
    }
}

// Composition root: the only place that knows the concrete classes
const service = new WelcomeService(new SmtpEmailSender());
service.welcome('a@b.nl');
```

`WelcomeService` depends only on the `EmailSender` interface.

## Testing with a fake

```typescript
class FakeEmailSender implements EmailSender {
    sent: { to: string; body: string }[] = [];

    send(to: string, body: string): void {
        this.sent.push({ to, body });
    }
}

const fake = new FakeEmailSender();
new WelcomeService(fake).welcome('a@b.nl');

console.assert(fake.sent.length === 1);
console.assert(fake.sent[0].body === 'Welcome!');
```
