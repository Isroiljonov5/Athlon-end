from django.shortcuts import render, redirect
from django.contrib import messages
from .models import Event, TeamMember
from .forms import EventRegistrationForm

def register(request):
    if request.method == 'POST':
        form = EventRegistrationForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Registration successful!')
            return redirect('/')
    else:
        form = EventRegistrationForm()

    return render(request, 'contact.html', {'form': form})

def home(request):
    members = TeamMember.objects.all()
    recent_events = Event.objects.all().order_by('-id')[:3]
    return render(request, 'index.html', {'events': recent_events ,'members': members})

def about(request):
    return render(request, 'aboutus.html')

def all_events(request):
    events = Event.objects.all().order_by('-date')
    return render(request, 'events.html', {'events': events})

def team(request):
    members = TeamMember.objects.all()
    return render(request, 'ourteam.html', {'members': members})
from django.contrib import messages




