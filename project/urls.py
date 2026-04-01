from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from app.views import UserViewSet   

# Create router
router = DefaultRouter()
router.register(r'users', UserViewSet,basename='users')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include(router.urls)),
]