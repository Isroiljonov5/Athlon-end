from django.urls import path
from . import views

app_name = 'main'

urlpatterns = [
    path('', views.home, name='home'),
    path('events/', views.all_events, name='all_events'),
    path('team/', views.team, name='team'),  
    path('register/', views.register, name='register'), 
    path('about/', views.about, name='about'),
]
