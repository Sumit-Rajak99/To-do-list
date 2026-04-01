from .models import User 
from rest_framework import viewsets
from app.Serializers import UserSerializer

# ViewSet for User (Account)
class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet for viewing user accounts
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer