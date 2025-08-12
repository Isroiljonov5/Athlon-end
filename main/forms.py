from django import forms
from .models import EventRegistration

class EventRegistrationForm(forms.ModelForm):
    class Meta:
        model = EventRegistration
        fields = ['full_name', 'telegram_username', 'description']
        widgets = {
            'full_name': forms.TextInput(attrs={
                'class': 'input-class',
                'id': 'name',
                'placeholder': 'Ismingiz'
            }),
            'telegram_username': forms.TextInput(attrs={
                'class': 'input-class',
                'id': 'username',
                'placeholder': 'Telegram username'
            }),
            'description': forms.Textarea(attrs={
                'class': 'textarea-class',
                'id': 'comment',
                'rows': 4,
                'placeholder': 'Xabar matni'
            }),
        }
